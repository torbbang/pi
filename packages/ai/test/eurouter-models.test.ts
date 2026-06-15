import { afterEach, describe, expect, it } from "vitest";
import { findEnvKeys, getEnvApiKey } from "../src/env-api-keys.ts";
import { getModel, getModels } from "../src/models.ts";

const originalEurouterApiKey = process.env.EUROUTER_API_KEY;

afterEach(() => {
	if (originalEurouterApiKey === undefined) {
		delete process.env.EUROUTER_API_KEY;
	} else {
		process.env.EUROUTER_API_KEY = originalEurouterApiKey;
	}
});

describe("EUrouter models", () => {
	it("registers the default Kimi K2.6 model via OpenAI-compatible Chat Completions API", () => {
		const model = getModel("eurouter", "kimi-k2.6");

		expect(model).toBeDefined();
		expect(model.api).toBe("openai-completions");
		expect(model.provider).toBe("eurouter");
		expect(model.baseUrl).toBe("https://api.eurouter.ai/v1");
		expect(model.input).toEqual(["text", "image"]);
		expect(model.cost).toEqual({
			input: 0.8,
			output: 3.5,
			cacheRead: 0.2,
			cacheWrite: 0,
		});
		expect(model.contextWindow).toBe(256000);
		expect(model.maxTokens).toBe(256000);
	});

	it("registers only tool-capable EUrouter models pointing at the EUrouter gateway", () => {
		const models = getModels("eurouter");

		expect(models.length).toBeGreaterThan(0);
		for (const model of models) {
			expect(model.provider).toBe("eurouter");
			expect(model.api).toBe("openai-completions");
			expect(model.baseUrl).toBe("https://api.eurouter.ai/v1");
		}
	});

	it("resolves EUROUTER_API_KEY from the environment", () => {
		process.env.EUROUTER_API_KEY = "test-eurouter-key";

		expect(findEnvKeys("eurouter")).toEqual(["EUROUTER_API_KEY"]);
		expect(getEnvApiKey("eurouter")).toBe("test-eurouter-key");
	});
});
