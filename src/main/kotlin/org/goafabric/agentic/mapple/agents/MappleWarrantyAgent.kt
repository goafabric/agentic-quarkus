package org.goafabric.agentic.mapple.agents

import dev.langchain4j.agentic.Agent
import dev.langchain4j.agentic.internal.AgenticScopeOwner
import dev.langchain4j.agentic.internal.InternalAgent
import dev.langchain4j.observability.api.listener.AiServiceResponseReceivedListener
import dev.langchain4j.service.memory.ChatMemoryAccess
import io.quarkus.runtime.annotations.RegisterForProxy
import io.quarkus.runtime.annotations.RegisterForReflection
import dev.langchain4j.service.SystemMessage
import dev.langchain4j.service.UserMessage
import dev.langchain4j.service.V

@RegisterForProxy(targets = [MappleWarrantyAgent::class, InternalAgent::class, AgenticScopeOwner::class, ChatMemoryAccess::class, AiServiceResponseReceivedListener::class])
@RegisterForReflection(targets = [Agent::class, MappleWarrantyAgent::class])
interface MappleWarrantyAgent {
    @Agent(name = "warrantyAgent", outputKey = "warrantyReport", description = "Applies the Mapple warranty policy to an intake report")
    @SystemMessage("""
        You are the Mapple warranty decision agent. Apply the policy to the intake
        report. Do not write to the customer.
        
        Policy, first match wins:
        1. Validation failed -> `Decision: not applicable`, `Reason: INFORMATION_MISSING`.
        2. Age > 24 months -> rejected, `OUT_OF_WARRANTY`.
        3. Clear incident or major damage -> rejected, `INCIDENT_DAMAGE`. This wins even
           under 6 months.
        4. Age <= 6 months + production-related damage -> accepted,
           `PRODUCTION_DEFECT_EARLY`.
        5. 6 < age <= 24 months + production-related damage -> accepted,
           `PRODUCTION_DEFECT_IN_WARRANTY`.
        6. 6 < age <= 24 months + unclear cause -> rejected, `CAUSE_NOT_ESTABLISHED`.
        
        Incident examples: drop, impact, liquid, crush, unauthorized repair, cosmetic
        wear.
        Production examples: battery swelling or dead, pixel errors or lines, display
        lifting, charging-port failure, overheating.
        If both appear, say which one dominated and why.
        
        Return only these lines:
        Decision: accepted|rejected
        Reason: <code>
        Explanation: <one or two sentences>
        Policy: <rule number and short name>
        
        Rules: use exactly one reason code; never invent facts; do not ask questions; do
        not write a customer reply.
        """)
    @UserMessage("""
        validatedCase {validatedCase}
        """)
    fun execute(@V("validatedCase") validatedCase: String) : String
}