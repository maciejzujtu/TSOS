import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"

import * as TSOS from "@"
import type { AnyEndpoint } from "@"

test("public endpoint exports match the independently captured complete UJ method index", async () => {
    const snapshot = JSON.parse(
        await readFile(new URL("../fixtures/uj-method-index.json", import.meta.url), "utf8"),
    ) as {
        checkedDate: string
        paths: string[]
    }
    const paths: string[] = []
    for (const [name, value] of Object.entries(TSOS)) {
        if (name.endsWith("Endpoints") && value && typeof value === "object") {
            for (const endpoint of Object.values(value) as AnyEndpoint[]) {
                assert.match(endpoint.path, /^services\//)
                paths.push(endpoint.path)
            }
        }
    }
    assert.equal(
        new Set(paths).size,
        paths.length,
        "endpoint paths must have unique public definitions",
    )
    assert.deepEqual(paths.sort(), snapshot.paths)
    assert.equal(paths.length, 593)
})
