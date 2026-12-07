package org.goafabric.agentic.mapple.tools

import jakarta.enterprise.context.ApplicationScoped
import org.slf4j.Logger
import org.slf4j.LoggerFactory

@ApplicationScoped
class MappleProductCatalogTool {
    private val log: Logger = LoggerFactory.getLogger(this.javaClass)

    private val products: String = Thread.currentThread().contextClassLoader
        .getResourceAsStream("mapple-returns/catalog/products.txt")
        ?.use { it.bufferedReader().readText() }
        ?: throw IllegalStateException("Mapple product catalog not found at classpath:mapple-returns/catalog/products.txt")

    @io.quarkiverse.mcp.server.Tool(name = "getProducts", description = "Returns the Mapple product catalog with all valid display names, variants, SKUs and aliases") //@dev.langchain4j.agent.tool.Tool
    fun getProducts(): String {
        log.info("retrieving catalog products")
        return products
    }
}
