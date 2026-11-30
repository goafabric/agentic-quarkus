package org.goafabric.agentic.mapple.tools

import dev.langchain4j.agent.tool.Tool
import jakarta.enterprise.context.ApplicationScoped

@ApplicationScoped
class MappleProductCatalogTool {

    private val products: String = Thread.currentThread().contextClassLoader
        .getResourceAsStream("mapple-returns/catalog/products.txt")
        ?.use { it.bufferedReader().readText() }
        ?: throw IllegalStateException("Mapple product catalog not found at classpath:mapple-returns/catalog/products.txt")

    @Tool("Returns the Mapple product catalog with all valid display names, variants, SKUs and aliases")
    fun getProducts(): String = products
}
