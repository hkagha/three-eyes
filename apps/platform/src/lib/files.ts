/**
 * The only file-storage surface the app uses: a subset of R2's API that maps one-to-one
 * onto S3 (PutObject, GetObject, DeleteObject), so files can move to an S3-compatible
 * Swedish cloud later by swapping this adapter.
 */
export interface StoredObject {
  body: ReadableStream;
  httpMetadata?: { contentType?: string };
  size: number;
}
export interface Files {
  put(key: string, value: ArrayBuffer | Uint8Array, options?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  get(key: string): Promise<StoredObject | null>;
  delete(key: string): Promise<void>;
}
