package org.goafabric.agentic.mapple.agents

import dev.langchain4j.agentic.Agent
import dev.langchain4j.agentic.declarative.HumanInTheLoop
import dev.langchain4j.agentic.declarative.SequenceAgent
import dev.langchain4j.agentic.internal.AgenticScopeOwner
import dev.langchain4j.agentic.internal.InternalAgent
import dev.langchain4j.agentic.scope.AgenticScopeAccess
import dev.langchain4j.service.V
import io.quarkus.runtime.annotations.RegisterForProxy
import io.quarkus.runtime.annotations.RegisterForReflection
import org.goafabric.agentic.mapple.guards.MappleEmailApprovalAgent

@RegisterForProxy(targets = [MappleReturnOrchestrator::class, InternalAgent::class, AgenticScopeOwner::class, AgenticScopeAccess::class])
@RegisterForReflection(targets = [MappleReturnOrchestrator::class, SequenceAgent::class, HumanInTheLoop::class, Agent::class])
interface MappleReturnOrchestrator {
    @SequenceAgent(outputKey = "output",
        description = "Orchestrates the Mapple warranty return flow (intake, warranty, output, email approval)",
        subAgents = [MappleIntakeAgent::class, MappleWarrantyAgent::class, MappleOutputAgent::class,
            MappleEmailApprovalAgent::class])
    fun execute(@V("customerCase") customerCase: String): String

}
