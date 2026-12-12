import assert from "node:assert/strict"
import test from "node:test"

import { StatementsService } from "@/services/statements/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("Statements requires one complete statement selector and nonempty batch lists", async () => {
    const request = new MockRequestExecutor()
    const service = new StatementsService(request)

    await assert.rejects(() => service.getStatement(), TypeError)
    await assert.rejects(() => service.getStatement({ statementCode: "RULES" }), TypeError)
    await assert.rejects(() => service.getStatement({ version: 1 }), TypeError)
    await assert.rejects(
        () => service.getStatement({ statementId: 1, statementCode: "RULES", version: 1 }),
        TypeError,
    )
    await assert.rejects(() => service.getStatements({ statementIds: [] }), TypeError)
    await assert.rejects(() => service.getStatementDeclarations({ declarationIds: [] }), TypeError)
    assert.equal(request.calls.length, 0)

    await service.getStatement({ statementId: 0 })
    await service.getStatement({ statementCode: "RULES", version: 0 })
    assert.equal((request.calls[0]?.params as { statement_id: number }).statement_id, 0)
    assert.equal((request.calls[1]?.params as { version: number }).version, 0)
})
