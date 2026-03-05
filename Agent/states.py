from pydantic import BaseModel,Field, ConfigDict
from typing import Optional

class File(BaseModel):
    path: str = Field(description="The Path to the file to be created or modified")
    purpose: str = Field(description="The purpose of the file. eg: Main application logic, authentication logic, data proceesing module etc")

class Plan(BaseModel):
    name: str = Field(description="The name of the application to be built")
    description: str = Field(description="A one liner about the app to be build. e.g: Simple Web application for a Calculator")
    techStack: str = Field(description="The tech stacl to be used to build the application. e.g: 'Python','Java Script'")
    features: list[str]=Field(description="List of features the application should have. e.g: user authentication, data visualization")
    files: list[File]= Field(description="A list of files to be created. Each with a path and purpose")

class ImplementationTask(BaseModel):
    filePath: str = Field(description="The path to the file to be modified")
    task_description: str = Field(description="A detailed description of the task to be performed on the file e.g: 'add user'")

class TaskPlan(BaseModel):
    implementation_steps:list[ImplementationTask]= Field(description="A list of steps to be taken for the task")  
    model_config = ConfigDict(extra="allow")      

class CoderState(BaseModel):
    task_plan: TaskPlan=Field(description="The plan for the task to be implemented")
    current_step_idx: int= Field(description="The index of the current step in the implementation steps")  
    current_file_content : Optional[str] = Field(default=None,description="The content of the file currently being edited")