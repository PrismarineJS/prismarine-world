import * as iteratorsNs from "./iterators";
import * as worldNs from "./world";

declare namespace loader {
    export { iteratorsNs as iterators, worldNs as world };
    export type World = worldNs.World;
    export type WorldSync = worldNs.WorldSync;
    export type Chunk = worldNs.Chunk;
    export type ChunkGenerator = worldNs.ChunkGenerator;
    export type ChunkCoordinates = worldNs.ChunkCoordinates;
    export type ChunkCoordsAndColumn = worldNs.ChunkCoordsAndColumn;
    export type WorldRaycastBlock = worldNs.WorldRaycastBlock;
    export type StorageProvider = worldNs.StorageProvider;
}

declare function loader(mcVersion?: string): typeof worldNs.World;
export = loader;
