package org.goafabric.agentic.mapple.web

import io.quarkus.runtime.annotations.RegisterForReflection
import jakarta.enterprise.context.ApplicationScoped
import jakarta.ws.rs.*
import jakarta.ws.rs.core.MediaType
import jakarta.ws.rs.core.Response
import org.goafabric.agentic.mapple.logic.MappleLogic
import org.goafabric.agentic.mapple.logic.RunStatus

@Path("/api/mapple")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
class MappleController(
    private val mappleLogic: MappleLogic,
) {

    @GET
    @Path("/cases")
    fun cases(): List<CaseSummary> = mappleLogic.cases()

    @GET
    @Path("/cases/{caseId}")
    fun getCase(@PathParam("caseId") caseId: String): CaseDetail = mappleLogic.getCase(caseId)

    @POST
    @Path("/cases/{caseId}/run")
    fun run(@PathParam("caseId") caseId: String): Response =
        Response.accepted(mappleLogic.run(caseId)).build()

    @POST
    @Path("/runs")
    @Consumes(MediaType.APPLICATION_JSON)
    fun runCustom(request: CustomCaseRequest): Response =
        Response.accepted(mappleLogic.runCustom(request.content)).build()

    @POST
    @Path("/runs/{runId}/email")
    @Consumes(MediaType.APPLICATION_JSON)
    fun decideEmail(@PathParam("runId") runId: String, request: EmailDecisionRequest): Response {
        mappleLogic.decideEmail(runId, request.send)
        return Response.noContent().build()
    }

    @GET
    @Path("/runs/{runId}")
    fun runStatus(@PathParam("runId") runId: String): RunStatus = mappleLogic.runStatus(runId)
}

@RegisterForReflection
data class CaseSummary(val id: String, val title: String)

@RegisterForReflection
data class CaseDetail(val id: String, val title: String, val content: String)

@RegisterForReflection
class CustomCaseRequest {
    var content: String? = null
}

@RegisterForReflection
class EmailDecisionRequest {
    var send: Boolean = false
}
