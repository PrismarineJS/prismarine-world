/* eslint-env mocha */

const assert = require('assert')
const { Vec3 } = require('vec3')
const World = require('../')('1.8')
const Chunk = require('prismarine-chunk')('1.8')

describe('emitUpdate option on block setters', function () {
  function createWorld () {
    const chunk = new Chunk()
    const world = new World(() => chunk)
    world.setLoadedColumn(0, 0, chunk, false)
    return world
  }

  it('emits blockUpdate by default and suppresses it when emitUpdate is false on World', async () => {
    const world = createWorld()
    const pos = new Vec3(1, 10, 1)
    let updates = 0
    let posUpdates = 0

    world.on('blockUpdate', () => { updates++ })
    world.on(`blockUpdate:${pos}`, () => { posUpdates++ })

    await world.setBlockStateId(pos, 16)
    assert.strictEqual(updates, 1)
    assert.strictEqual(posUpdates, 1)

    await world.setBlockStateId(pos, 32, false)
    assert.strictEqual(updates, 1)
    assert.strictEqual(posUpdates, 1)
    assert.strictEqual(await world.getBlockStateId(pos), 32)

    await world.setBlockType(pos, 3, false)
    await world.setBlockData(pos, 1, false)
    await world.setBlockLight(pos, 7, false)
    await world.setSkyLight(pos, 9, false)
    await world.setBiome(pos, 4, false)
    const block = await world.getBlock(pos)
    await world.setBlock(pos, block, false)

    assert.strictEqual(updates, 1)
    assert.strictEqual(posUpdates, 1)
    assert.strictEqual(await world.getBlockType(pos), 3)
    assert.strictEqual(await world.getBlockData(pos), 1)
    assert.strictEqual(await world.getBlockLight(pos), 7)
    assert.strictEqual(await world.getSkyLight(pos), 9)
    assert.strictEqual(await world.getBiome(pos), 4)
  })

  it('emits blockUpdate by default and suppresses it when emitUpdate is false on WorldSync', () => {
    const world = createWorld()
    const pos = new Vec3(2, 12, 2)
    let updates = 0
    let posUpdates = 0

    world.sync.on('blockUpdate', () => { updates++ })
    world.sync.on(`blockUpdate:${pos}`, () => { posUpdates++ })

    world.sync.setBlockStateId(pos, 16)
    assert.strictEqual(updates, 1)
    assert.strictEqual(posUpdates, 1)

    world.sync.setBlockStateId(pos, 32, false)
    assert.strictEqual(updates, 1)
    assert.strictEqual(posUpdates, 1)
    assert.strictEqual(world.sync.getBlockStateId(pos), 32)

    world.sync.setBlockType(pos, 5, false)
    world.sync.setBlockData(pos, 2, false)
    world.sync.setBlockLight(pos, 6, false)
    world.sync.setSkyLight(pos, 8, false)
    world.sync.setBiome(pos, 3, false)
    const block = world.sync.getBlock(pos)
    world.sync.setBlock(pos, block, false)

    assert.strictEqual(updates, 1)
    assert.strictEqual(posUpdates, 1)
    assert.strictEqual(world.sync.getBlockType(pos), 5)
    assert.strictEqual(world.sync.getBlockData(pos), 2)
    assert.strictEqual(world.sync.getBlockLight(pos), 6)
    assert.strictEqual(world.sync.getSkyLight(pos), 8)
    assert.strictEqual(world.sync.getBiome(pos), 3)
  })
})
