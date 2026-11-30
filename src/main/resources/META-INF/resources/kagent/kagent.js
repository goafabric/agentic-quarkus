(() => {
    "use strict";

    const MCP_URL = new URLSearchParams(location.search).get("mcp") || "/api/kagent/mcp";
    const TASKS_META = {
        "io.modelcontextprotocol/clientCapabilities": { extensions: { "io.modelcontextprotocol/tasks": {} } },
    };
    const PART_TYPE = "kagent.dev/a2a/part-type";

    const ROLES = [
        { match: /returns/, emoji: "🧭", orchestrator: true },
        { match: /intake/, emoji: "📥" },
        { match: /guarantee/, emoji: "🛡️" },
        { match: /output/, emoji: "✉️" },
    ];

    const BADGE_EMOJI = {
        accepted: "✅",
        rejected: "❌",
        "information-missing": "⚠️",
        error: "⚠️",
        running: "⏳",
        queued: "⏳",
    };

    const GENERIC_AVATAR = `
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="32" fill="#ececf0"/>
            <circle cx="32" cy="25" r="11" fill="#b9b9c0"/>
            <path d="M13 64c2-12 9-18 19-18s17 6 19 18" fill="#b9b9c0"/>
        </svg>`;

    const CASE_PROFILES = {
        "case-01-homer": {
            tagline: "Safety inspector at the nuclear plant",
            avatar: `
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="32" fill="#ffe7a8"/>
                    <ellipse cx="32" cy="37" rx="16" ry="18" fill="#f7d64a"/>
                    <path d="M18 24c2-7 8-10 14-10s12 3 14 10" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>
                    <circle cx="16" cy="36" r="3.5" fill="#f7d64a"/>
                    <circle cx="48" cy="36" r="3.5" fill="#f7d64a"/>
                    <circle cx="26" cy="34" r="2.4" fill="#242424"/>
                    <circle cx="38" cy="34" r="2.4" fill="#242424"/>
                    <ellipse cx="32" cy="41" rx="3.2" ry="2.2" fill="#e0b63c"/>
                    <path d="M23 46c4 4 14 4 18 0" fill="none" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="24" cy="45" r="1" fill="#8a5a2b"/>
                    <circle cx="28" cy="48" r="1" fill="#8a5a2b"/>
                    <circle cx="36" cy="48" r="1" fill="#8a5a2b"/>
                    <circle cx="40" cy="45" r="1" fill="#8a5a2b"/>
                    <path d="M14 64c2-9 9-14 18-14s16 5 18 14" fill="#ffffff"/>
                </svg>`,
        },
        "case-02-bart": {
            tagline: "Skateboarder and professional underachiever",
            avatar: `
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="32" fill="#ffe6a3"/>
                    <path d="M17 27l3-11 4 8 3-12 4 10 3-11 4 11 3-10 4 12 2-8 1 12" fill="#f7d64a" stroke="#d9b22b" stroke-width="1.5" stroke-linejoin="round"/>
                    <ellipse cx="32" cy="37" rx="16" ry="17" fill="#f7d64a"/>
                    <circle cx="16" cy="36" r="3.5" fill="#f7d64a"/>
                    <circle cx="48" cy="36" r="3.5" fill="#f7d64a"/>
                    <circle cx="26" cy="34" r="2.4" fill="#242424"/>
                    <circle cx="38" cy="34" r="2.4" fill="#242424"/>
                    <ellipse cx="32" cy="41" rx="3" ry="2" fill="#e0b63c"/>
                    <path d="M25 47c4 2 10 2 14-1" fill="none" stroke="#6b3f1d" stroke-width="2" stroke-linecap="round"/>
                    <path d="M14 64c2-9 9-14 18-14s16 5 18 14" fill="#e23b3b"/>
                </svg>`,
        },
        "case-03-marge": {
            tagline: "Homemaker and voice of reason",
            avatar: `
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="32" fill="#d9ecff"/>
                    <path d="M17 34c-2-20 5-28 15-28s17 8 15 28z" fill="#2f6fd0"/>
                    <ellipse cx="32" cy="38" rx="15" ry="16" fill="#f7d64a"/>
                    <path d="M17 34c2 6 5 9 7 10M47 34c-2 6-5 9-7 10" fill="none" stroke="#2f6fd0" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="26" cy="36" r="2.3" fill="#242424"/>
                    <circle cx="38" cy="36" r="2.3" fill="#242424"/>
                    <ellipse cx="32" cy="42" rx="3" ry="2" fill="#e0b63c"/>
                    <path d="M26 48c3 2 9 2 12 0" fill="none" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/>
                    <path d="M14 64c2-9 9-14 18-14s16 5 18 14" fill="#3ba55d"/>
                    <circle cx="27" cy="52" r="1.8" fill="#e23b3b"/>
                    <circle cx="32" cy="54" r="1.8" fill="#e23b3b"/>
                    <circle cx="37" cy="52" r="1.8" fill="#e23b3b"/>
                </svg>`,
        },
        "case-04-lisa": {
            tagline: "Student, saxophonist, vegetarian",
            avatar: `
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="32" fill="#ffe3ee"/>
                    <path d="M17 31l2-13 4 8 3-12 4 10 4-11 4 11 3-10 4 12 2-9 2 14z" fill="#f7d64a" stroke="#d9b22b" stroke-width="1.5" stroke-linejoin="round"/>
                    <ellipse cx="32" cy="38" rx="15" ry="16" fill="#f7d64a"/>
                    <circle cx="26" cy="36" r="2.3" fill="#242424"/>
                    <circle cx="38" cy="36" r="2.3" fill="#242424"/>
                    <ellipse cx="32" cy="42" rx="3" ry="2" fill="#e0b63c"/>
                    <path d="M27 48c3 2 7 2 10 0" fill="none" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/>
                    <path d="M14 64c2-9 9-14 18-14s16 5 18 14" fill="#e23b3b"/>
                    <circle cx="27" cy="52" r="1.6" fill="#ffffff"/>
                    <circle cx="32" cy="54" r="1.6" fill="#ffffff"/>
                    <circle cx="37" cy="52" r="1.6" fill="#ffffff"/>
                </svg>`,
        },
        "case-05-burns": {
            tagline: "Owner of the Springfield Nuclear Power Plant",
            avatar: `
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="32" fill="#e6f0dc"/>
                    <path d="M15 30c0-4 3-6 6-6M49 30c0-4-3-6-6-6" fill="none" stroke="#b9b9b9" stroke-width="4" stroke-linecap="round"/>
                    <ellipse cx="32" cy="37" rx="15" ry="17" fill="#d9de9b"/>
                    <ellipse cx="32" cy="27" rx="10" ry="6" fill="#e6ebae"/>
                    <circle cx="26" cy="34" r="2.3" fill="#242424"/>
                    <circle cx="38" cy="34" r="2.3" fill="#242424"/>
                    <ellipse cx="32" cy="41" rx="3.2" ry="2.4" fill="#b9be7d"/>
                    <path d="M25 48c4-3 10-3 14 0" fill="none" stroke="#6e6e4f" stroke-width="2" stroke-linecap="round"/>
                    <path d="M12 64c2-10 10-15 20-15s18 5 20 15" fill="#2b2b2b"/>
                    <path d="M28 50l4 6 4-6" fill="#f5f5f5"/>
                </svg>`,
        },
        "case-06-bob": {
            tagline: "Scheming TV villain with a grudge",
            avatar: `
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="32" fill="#e9e1f5"/>
                    <path d="M20 40c-6-10-6-24 2-32 3 4 6 4 10 0 4 4 7 4 10 0 8 8 8 22 2 32z" fill="#c8322b"/>
                    <ellipse cx="32" cy="40" rx="13" ry="14" fill="#f7d64a"/>
                    <path d="M23 33l7 2M41 33l-7 2" fill="none" stroke="#242424" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="27" cy="37" r="2.2" fill="#242424"/>
                    <circle cx="37" cy="37" r="2.2" fill="#242424"/>
                    <ellipse cx="32" cy="43" rx="2.8" ry="2" fill="#e0b63c"/>
                    <path d="M26 49c4-2 8-2 12 0" fill="none" stroke="#6b3f1d" stroke-width="2" stroke-linecap="round"/>
                    <path d="M14 64c2-9 9-14 18-14s16 5 18 14" fill="#3d3d3d"/>
                    <path d="M14 64h36M17 58h30M20 52h24" stroke="#f5f5f5" stroke-width="2"/>
                </svg>`,
        },
    };

    const CUSTOM_ID = "custom";

    const CUSTOM_PROFILE = {
        tagline: "Write your own customer request",
        avatar: `
            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="32" fill="#e8f0fe"/>
                <path d="M18 46l2-9 20-20 7 7-20 20z" fill="#0071e3"/>
                <path d="M41 16l3-3a3 3 0 014 0l3 3a3 3 0 010 4l-3 3z" fill="#7aa7e8"/>
                <path d="M18 46l2-9 7 7z" fill="#1d1d1f"/>
            </svg>`,
    };

    function profileFor(caseId) {
        if (caseId === CUSTOM_ID) return CUSTOM_PROFILE;
        return CASE_PROFILES[caseId] || { tagline: "", avatar: GENERIC_AVATAR };
    }

    const state = {
        cases: [],
        selected: null,
        running: false,
        timer: null,
        agents: [],
    };

    const dom = {
        caseList: document.getElementById("case-list"),
        caseCount: document.getElementById("case-count"),
        caseAvatar: document.getElementById("case-avatar"),
        caseTitle: document.getElementById("case-title"),
        caseSubtitle: document.getElementById("case-subtitle"),
        caseContent: document.getElementById("case-content"),
        customContent: document.getElementById("custom-content"),
        runButton: document.getElementById("run-button"),
        statusBadge: document.getElementById("status-badge"),
        agents: document.getElementById("agents"),
        resultMeta: document.getElementById("result-meta"),
        resultText: document.getElementById("result-text"),
        mcpUrl: document.getElementById("mcp-url"),
    };

    // ---- kagent MCP client (Streamable HTTP, stateless) -------------------------------------

    let rpcId = 1;

    function parseRpcResponse(text, id) {
        const payloads = text
            .split("\n")
            .filter((line) => line.startsWith("data:"))
            .map((line) => JSON.parse(line.slice(5)));
        if (!payloads.length) return JSON.parse(text);
        return payloads.find((payload) => payload.id === id) || payloads[payloads.length - 1];
    }

    async function rpc(method, params) {
        const id = rpcId++;
        let response;
        try {
            response = await fetch(MCP_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json, text/event-stream",
                },
                body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
            });
        } catch (error) {
            throw new Error(
                "Cannot reach the kagent MCP endpoint at " + MCP_URL +
                " – is the Quarkus app running?"
            );
        }
        if (!response.ok) {
            const detail = (await response.text()).slice(0, 300);
            throw new Error("MCP " + response.status + (detail ? ": " + detail : ""));
        }

        const message = parseRpcResponse(await response.text(), id);
        if (message.error) throw new Error(message.error.message || JSON.stringify(message.error));
        return message.result;
    }

    function textOf(result) {
        const first = (result.content || []).find((part) => part.type === "text");
        return first ? first.text : "";
    }

    async function callTool(name, args, asTask) {
        const params = { name, arguments: args };
        if (asTask) params._meta = TASKS_META;
        const result = await rpc("tools/call", params);
        if (result.isError) throw new Error(textOf(result) || "Tool " + name + " failed");
        return result;
    }

    async function listAgents() {
        const result = await callTool("list_agents", {});
        return (result.structuredContent && result.structuredContent.agents) || [];
    }

    function decodeTaskId(taskId) {
        try {
            const base64 = taskId.replace(/^v1\./, "").replace(/-/g, "+").replace(/_/g, "/");
            const json = JSON.parse(atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4)));
            return { sessionId: json.sessionId, a2aTaskId: json.taskId };
        } catch (ignored) {
            return null;
        }
    }

    // ---- agent discovery and progress -------------------------------------------------------

    function roleOf(agent) {
        return ROLES.find((role) => role.match.test(agent.name)) || null;
    }

    function orderAgents(agents) {
        const rank = (agent) => {
            const index = ROLES.findIndex((role) => role.match.test(agent.name));
            return index < 0 ? ROLES.length : index;
        };
        return agents
            .filter((agent) => /^mapple/.test(agent.name))
            .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
    }

    async function discoverAgents() {
        state.agents = orderAgents(await listAgents());
        if (!state.agents.some((agent) => roleOf(agent) && roleOf(agent).orchestrator)) {
            throw new Error("No mapple-returns orchestrator found via list_agents");
        }
    }

    function orchestrator() {
        return state.agents.find((agent) => roleOf(agent) && roleOf(agent).orchestrator);
    }

    // Walks the orchestrator's timeline: an invoke_agent function_call starts a sub-agent,
    // the function_response with the same call id finishes it.
    function deriveProgress(items) {
        const calls = new Map();
        for (const item of items || []) {
            const parts = (item.artifact && item.artifact.parts) || (item.message && item.message.parts) || [];
            for (const part of parts) {
                const data = part.data;
                const type = part.metadata && part.metadata[PART_TYPE];
                if (!data || data.name !== "invoke_agent") continue;

                if (type === "function_call") {
                    const agent = data.args && data.args.agent;
                    if (agent) calls.set(data.id, { name: agent.name, state: "RUNNING" });
                } else if (type === "function_response" && calls.has(data.id)) {
                    const call = calls.get(data.id);
                    const output = data.response && data.response.output;
                    if (output && output.state === "TASK_STATE_COMPLETED") {
                        call.state = "DONE";
                        call.output = output.text;
                    } else {
                        call.state = "ERROR";
                        call.error = (output && output.text) || JSON.stringify(data.response);
                    }
                }
            }
        }

        const byName = new Map();
        calls.forEach((call) => byName.set(call.name, call));
        return byName;
    }

    async function fetchProgress(ids) {
        const result = await callTool("get_task", { session_id: ids.sessionId, task_id: ids.a2aTaskId });
        return deriveProgress(result.structuredContent && result.structuredContent.items);
    }


    // ---- rendering --------------------------------------------------------------------------

    function setBadge(label, modifier) {
        const emoji = BADGE_EMOJI[modifier];
        dom.statusBadge.textContent = (emoji ? emoji + " " : "") + label;
        dom.statusBadge.className = "badge" + (modifier ? " " + modifier : "");
    }

    function addMeta(label, value) {
        const item = document.createElement("span");
        const strong = document.createElement("strong");
        strong.textContent = label + ": ";
        item.append(strong, document.createTextNode(value));
        dom.resultMeta.append(item);
    }

    function customText() {
        return dom.customContent.value.trim();
    }

    function canRun() {
        if (!state.selected) return false;
        return state.selected !== CUSTOM_ID || customText().length > 0;
    }

    function syncRunControls() {
        dom.customContent.readOnly = state.running;
        dom.runButton.disabled = state.running || !canRun();
    }

    function updateSelectedTile() {
        dom.caseList.querySelectorAll(".case-tile").forEach((tile) => {
            tile.classList.toggle("selected", tile.dataset.caseId === state.selected);
        });
    }

    function renderCases() {
        dom.caseList.innerHTML = "";
        state.cases.concat([{ id: CUSTOM_ID, title: "Your own case" }]).forEach((testCase) => {
            const profile = profileFor(testCase.id);

            const tile = document.createElement("button");
            tile.type = "button";
            tile.className = "case-tile";
            tile.dataset.caseId = testCase.id;

            const avatar = document.createElement("span");
            avatar.className = "case-avatar";
            avatar.setAttribute("aria-hidden", "true");
            avatar.innerHTML = profile.avatar;

            const textBlock = document.createElement("span");
            textBlock.className = "case-text-block";

            const title = document.createElement("span");
            title.className = "case-title";
            title.textContent = testCase.title;

            const id = document.createElement("span");
            id.className = "case-id";
            id.textContent = testCase.id === CUSTOM_ID ? "enter your own request" : testCase.id;

            textBlock.append(title, id);
            tile.append(avatar, textBlock);
            tile.addEventListener("click", () => selectCase(testCase.id));
            dom.caseList.append(tile);
        });
        dom.caseCount.textContent = state.cases.length + 1 + " cases";
        updateSelectedTile();
    }

    // agents: [{ name, state, output?, error? }], current: name of the agent that is working
    function renderAgents(agents, current) {
        dom.agents.innerHTML = "";
        agents.forEach((agent) => {
            const role = roleOf(agent);
            const pill = document.createElement("span");
            pill.className = "agent " + String(agent.state || "PENDING").toLowerCase();
            if (agent.name === current) pill.classList.add("current");
            if (agent.output) pill.title = agent.output;
            if (agent.error) pill.title = agent.error;

            const dot = document.createElement("span");
            dot.className = "dot";

            const emoji = document.createElement("span");
            emoji.className = "agent-emoji";
            emoji.textContent = role ? role.emoji : "🤖";

            const label = document.createElement("span");
            label.className = "agent-name";
            label.textContent = agent.name;

            const phase = document.createElement("span");
            phase.className = "agent-state";
            phase.textContent = String(agent.state || "pending").toLowerCase();

            pill.append(dot, emoji, label, phase);
            dom.agents.append(pill);
        });
    }

    // the orchestrator is only the entry point and is not shown, like in the Quarkus UI
    function pipeline(progress) {
        return state.agents
            .filter((agent) => !(roleOf(agent) || {}).orchestrator)
            .map((agent) => Object.assign({ name: agent.name, state: "PENDING" }, progress && progress.get(agent.name)));
    }

    function currentAgentOf(agents) {
        const running = agents.find((agent) => agent.state === "RUNNING");
        return running ? running.name : null;
    }

    function resetResult() {
        delete dom.resultText.dataset.approvalFor;
        setBadge("IDLE", "");
        dom.resultMeta.innerHTML = "";
        dom.resultText.classList.add("empty");
        dom.resultText.textContent = "Run the flow to see the output agent's reply.";
        renderAgents(pipeline(null), null);
    }

    // ---- test cases (served by the existing Quarkus REST API, same source as the / UI) ------

    async function loadCases() {
        const response = await fetch("/api/mapple/cases");
        if (!response.ok) throw new Error("Could not list test cases: " + response.status);
        return response.json();
    }

    async function loadCase(caseId) {
        const response = await fetch("/api/mapple/cases/" + encodeURIComponent(caseId));
        if (!response.ok) throw new Error("Unknown test case " + caseId);
        return response.json();
    }

    function selectCustom() {
        const profile = profileFor(CUSTOM_ID);
        state.selected = CUSTOM_ID;
        dom.caseAvatar.innerHTML = profile.avatar;
        dom.caseTitle.textContent = "Your own case";
        dom.caseSubtitle.textContent = profile.tagline;
        dom.caseContent.hidden = true;
        dom.customContent.hidden = false;
        dom.customContent.focus();
        updateSelectedTile();
        syncRunControls();
        resetResult();
    }

    async function selectCase(caseId) {
        if (state.running || caseId === state.selected) return;
        if (caseId === CUSTOM_ID) {
            selectCustom();
            return;
        }

        try {
            const detail = await loadCase(caseId);
            const profile = profileFor(detail.id);
            state.selected = caseId;
            dom.caseAvatar.innerHTML = profile.avatar;
            dom.caseTitle.textContent = detail.title;
            dom.caseSubtitle.textContent = profile.tagline
                ? detail.id + " · " + profile.tagline
                : detail.id;
            dom.caseContent.textContent = detail.content;
            dom.caseContent.hidden = false;
            dom.customContent.hidden = true;
            dom.caseContent.classList.remove("empty");
            syncRunControls();
            updateSelectedTile();
            resetResult();
        } catch (error) {
            dom.caseTitle.textContent = "Could not load test case";
            dom.caseSubtitle.textContent = error.message;
        }
    }

    // ---- run: invoke_agent as MCP task, then poll -------------------------------------------

    function stopPolling() {
        state.running = false;
        if (state.timer) {
            clearTimeout(state.timer);
            state.timer = null;
        }
        syncRunControls();
    }

    function showError(message, progress) {
        stopPolling();
        dom.resultMeta.innerHTML = "";
        renderAgents(
            pipeline(progress).map((agent) => (agent.state === "RUNNING" ? { ...agent, state: "ERROR" } : agent)),
            null
        );
        setBadge("ERROR", "error");
        dom.resultText.classList.remove("empty");
        dom.resultText.textContent = message;
    }

    function field(text, name) {
        const match = new RegExp("^" + name + ":[ \\t]*(\\S.*)$", "mi").exec(text);
        return match ? match[1].trim() : null;
    }

    // ---- human in the loop: the orchestrator pauses on the built-in ask_user tool ------------
    // tasks/get then reports input_required with inputRequests keyed by request id. Each entry is an
    // elicitation whose schema has one field per question (enum = fixed choices) or, for tool approvals,
    // one boolean field per tool. tasks/update answers it with the same key.

    function approvalField(request) {
        const properties = (request.params.requestedSchema || {}).properties || {};
        const name = Object.keys(properties)[0];
        return name ? { name, schema: properties[name] } : null;
    }

    function choicesOf(schema) {
        if (schema.enum) return schema.enum.map((value) => ({ label: value, value }));
        if (schema.type === "boolean") return [{ label: "Approve", value: true }, { label: "Reject", value: false }];
        return [];
    }

    async function answerApproval(taskId, key, fieldName, value) {
        dom.resultText.querySelectorAll("button").forEach((button) => (button.disabled = true));
        try {
            await rpc("tasks/update", {
                taskId,
                inputResponses: { [key]: { action: "accept", content: { [fieldName]: value } } },
                _meta: TASKS_META,
            });
        } catch (error) {
            dom.resultText.textContent = error.message;
        }
    }

    function renderApproval(task, taskId, progress) {
        const key = Object.keys(task.inputRequests || {})[0];
        if (!key || dom.resultText.dataset.approvalFor === key) return;
        const request = task.inputRequests[key];
        const question = approvalField(request);
        if (!question) return;
        dom.resultText.dataset.approvalFor = key;

        const box = document.createElement("div");
        box.className = "approval";

        const title = document.createElement("div");
        title.className = "approval-title";
        title.textContent = "Human approval needed: " + (request.params.message || "Send this reply by email?");

        const actions = document.createElement("div");
        actions.className = "approval-actions";
        choicesOf(question.schema).forEach((choice, index) => {
            const button = document.createElement("button");
            button.type = "button";
            if (index === 0) button.className = "primary";
            button.textContent = choice.label;
            button.addEventListener("click", () => answerApproval(taskId, key, question.name, choice.value));
            actions.append(button);
        });

        box.append(title, actions);

        const output = progress && progress.get("mapple-output-agent");
        if (output && output.output) {
            const reply = document.createElement("div");
            reply.textContent = output.output;
            reply.style.whiteSpace = "pre-wrap";
            box.append(reply);
        }

        dom.resultText.classList.remove("empty");
        dom.resultText.textContent = "";
        dom.resultText.append(box);
    }

    function renderProgress(progress) {
        delete dom.resultText.dataset.approvalFor;
        const agents = pipeline(progress);
        const current = currentAgentOf(agents);
        renderAgents(agents, current);

        setBadge(current ? "RUNNING · " + current : "RUNNING", "running");
        dom.resultMeta.innerHTML = "";
        const completed = agents.filter((agent) => agent.state === "DONE").map((agent) => agent.name);
        if (completed.length) addMeta("Completed", completed.join(" → "));

        dom.resultText.classList.add("empty");
        dom.resultText.textContent = current ? current + " is working…" : "Agent flow running…";
    }

    function finishRun(task, ids, progress) {
        stopPolling();
        dom.resultMeta.innerHTML = "";

        const structured = (task.result && task.result.structuredContent) || {};
        const text = structured.text || textOf(task.result || {}) || task.statusMessage || "";
        const failed = structured.state && structured.state !== "TASK_STATE_COMPLETED";
        if (failed) {
            showError(text || "The run failed (" + structured.state + ").", progress);
            return;
        }

        renderAgents(pipeline(progress), null);
        const status = field(text, "Status") || "UNKNOWN";
        const reason = field(text, "Reason");
        setBadge(status, status.toLowerCase().replace(/_/g, "-"));
        if (reason) addMeta("Reason", reason);
        const email = field(text, "Email");
        if (email) addMeta("Email", email.toLowerCase().replace(/_/g, " "));
        addMeta("Session", ids.sessionId.slice(0, 8));
        dom.resultText.classList.remove("empty");
        dom.resultText.textContent = text || "(no output)";
    }

    async function poll(taskId, ids) {
        try {
            const [task, progress] = await Promise.all([
                rpc("tasks/get", { taskId, _meta: TASKS_META }),
                fetchProgress(ids).catch(() => new Map()),
            ]);

            if (task.status === "working") {
                renderProgress(progress);
                state.timer = setTimeout(() => poll(taskId, ids), Math.min(task.pollIntervalMs || 1000, 800));
            } else if (task.status === "completed") {
                finishRun(task, ids, await fetchProgress(ids).catch(() => progress));
            } else if (task.status === "input_required") {
                renderAgents(pipeline(progress), null);
                setBadge("WAITING FOR APPROVAL", "running");
                dom.resultMeta.innerHTML = "";
                renderApproval(task, taskId, progress);
                state.timer = setTimeout(() => poll(taskId, ids), 1000);
            } else {
                showError(task.statusMessage || "The task ended with status '" + task.status + "'.", progress);
            }
        } catch (error) {
            showError(error.message, null);
        }
    }

    async function runFlow() {
        if (!canRun() || state.running) return;

        state.running = true;
        if (state.timer) {
            clearTimeout(state.timer);
            state.timer = null;
        }

        syncRunControls();
        dom.resultMeta.innerHTML = "";
        dom.resultText.classList.remove("empty");
        dom.resultText.textContent = "Starting agent flow…";
        setBadge("RUNNING", "running");
        renderAgents(pipeline(null), null);

        try {
            if (!state.agents.length) {
                await discoverAgents();
                renderAgents(pipeline(null), null);
            }
            const content = state.selected === CUSTOM_ID ? customText() : (await loadCase(state.selected)).content;
            const agent = orchestrator();
            const started = await callTool(
                "invoke_agent",
                { agent: { namespace: agent.namespace, name: agent.name }, message: content },
                true
            );
            // with the tasks extension declared the result is a task descriptor, not tool content
            const taskId = started.taskId;
            const ids = taskId && decodeTaskId(taskId);
            if (!ids) throw new Error("invoke_agent did not return a pollable task");
            poll(taskId, ids);
        } catch (error) {
            showError(error.message, null);
        }
    }

    async function init() {
        dom.mcpUrl.textContent = MCP_URL;
        dom.runButton.addEventListener("click", runFlow);
        dom.customContent.addEventListener("input", syncRunControls);
        dom.caseAvatar.innerHTML = GENERIC_AVATAR;

        let discoveryError = null;
        try {
            await discoverAgents();
        } catch (error) {
            discoveryError = error;
        }
        resetResult();

        try {
            state.cases = await loadCases();
            renderCases();
            if (state.cases.length) await selectCase(state.cases[0].id);
        } catch (error) {
            dom.caseTitle.textContent = "Could not load test cases";
            dom.caseSubtitle.textContent = error.message;
        }

        if (discoveryError) {
            setBadge("ERROR", "error");
            dom.resultText.classList.remove("empty");
            dom.resultText.textContent = discoveryError.message + "\n\nCheck that the kagent port-forward is running and press Run flow to retry.";
        }
    }

    init();
})();
