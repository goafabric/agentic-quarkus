# description

Small program that shows how to do simple agentic workflows with Quarkus' Langchain4j abstraction.
Integrates and calls out to multiple MCP "servers" (https://github.com/goafabric/callee-service-quarkus, https://github.com/goafabric/person-service-quarkus, https://github.com/goafabric/observation-service-quarkus)
All configuration inside application.proprties

Can ran in two modes configured via "agentic.mode"
- "assistant" => simple prompt that integrates the MCP directly
- "agentic" => orchestration via a SuperVisorAgent, yet the results will be similar

# prerequisites

- provide an anthropic (aka claude) model via environment variables found in application.properties
- or use a local model via ollama and openai properties
- start required containers inside src/deploy/docker => stack up

# chat
- start the application locally inside your IDE and open port 50500, or use the container one on port 50600
- inside the chat try "say Homer" "find Homer" "observe Homer"                                                                                                              

# code
- connected mcp "servers" are auto configured via application.properties
- Asistant mode lives solely inside package "Assistant" => One class with a simple propmpt and MCP connection via "MCPToolBox"
- Agentic mode lives inside package "agents" => One Subagent per Usecase, orchestrated by the SuperVisoragent, everything just Annotations


# apple container run
container image pull goafabric/agentic-quarkus:$(grep '^version=' gradle.properties | cut -d'=' -f2)
"${(@z)${CRUNTIME:-docker run --pull always}}" --name agentic-quarkus --rm -p 50500:50500 \
-e OPENAI_API_KEY -e OPENAI_BASE_URL -e OPENAI_CHAT_MODEL \
goafabric/agentic-quarkus:$(grep '^version=' gradle.properties | cut -d'=' -f2)