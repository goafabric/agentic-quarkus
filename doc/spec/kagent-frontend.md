# intro

- if you take a look at this project you have an implementation of the mapple agent with quarkus agentic together with a frontend
- at the same time i currently have kagent running locally in kind
- if not done you can forward the agents with "kubectl port-forward -n kagent svc/kagent-controller 8083:8083"
- there is also a guide for mcp client implementation "https://kagent.dev/docs/kagent/latest/examples/agents-via-mcp/"

# requirement
- please add a second frontend under "/kagent" and leave the existing one, you can copy code
- it should behave exactly the same es the one connected to quarkus rest apis, but it should connect through kagent mcp
- if you list the agents via mcp you should find all mapple-agents including the orchestrator "mapple-returns"
- it should be frontend code only, no backend, if in production you would not connect to mcp directly
- for displaying the status of the agent in the frontend, you might need polling the status, as described in the "agents-via-mcp" doc

