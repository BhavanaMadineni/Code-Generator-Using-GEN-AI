from dotenv import load_dotenv
from pydantic import BaseModel, Field
from Agent.prompts import *
from Agent.states import *
from Agent.tools import *
from langgraph.constants import END
from langgraph.graph import StateGraph
from langchain_core.globals import set_debug,set_verbose
from langchain.agents import create_agent

load_dotenv()

from langchain_groq import ChatGroq

llm = ChatGroq(model="openai/gpt-oss-120b")
set_debug(True)
set_verbose(True)


def planner_agent(state: dict)-> dict:
    user_query = state["user_query"]
    prompt = planner_prompt(user_query)
    resp = llm.with_structured_output(Plan).invoke(prompt)
    if resp is None:
        raise ValueError("Planner didnot return a valid response")
    return {"plan":resp}

def architech_agent(state: dict)-> dict:
    plan: Plan = state["plan"]
    resp = llm.with_structured_output(TaskPlan).invoke(architect_prompt(plan))
    if resp is None:
        raise ValueError("Architect didnot return a valid response")
    resp.plan = plan
    return {"task_plan":resp}

def code_agent(state: dict)->dict:
    coder_state = state.get("coder_state")
    if coder_state is None:
        coder_state = CoderState(task_plan=state["task_plan"], current_step_idx=0)

    steps = coder_state.task_plan.implementation_steps
    if coder_state.current_step_idx >= len(steps):
        return {"coder_state": coder_state, "status": "DONE"}
    current_task = steps[coder_state.current_step_idx]

    existing_content = read_file.run(current_task.filePath)
    user_prompt = (f"task_description: ${current_task.task_description}\n"
                   f"File: ${current_task.filePath}\n"
                   f"Existing Content: ${existing_content}\n"
                   "Use write_files(path,content) to save your changes"
                   )
    system_prompt = coder_system_prompt()
    coder_tools = [read_file,write_file,list_files,get_current_directory]

    react_agent = create_agent(llm,coder_tools)
    react_agent.invoke({"messages": [{"role": "system", "content": system_prompt},
                                     {"role":"user","content":user_prompt}]})
    coder_state.current_step_idx += 1
    
    return {"coder_state":coder_state}


graph = StateGraph(dict)
graph.add_node("planner", planner_agent)
graph.add_node("architect", architech_agent)
graph.add_node("coder",code_agent)
graph.add_edge("planner", "architect")
graph.add_edge("architect","coder")
graph.add_conditional_edges("coder",
                            lambda s: "END" if s.get("status") == "DONE" else "coder",
                            {"END":END,"coder":"coder"}
                            )
graph.set_entry_point("planner")


agent = graph.compile()

if __name__ == "__main__":
    user_query = "Create a simple calculator web application"
    result = agent.invoke({"user_query":user_query},
                          {"recursion_limit":100})
    print(result)
