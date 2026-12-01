import { exists, mapValues } from '../../runtime.ts';
export interface GetActionLogExportDownloadResponse {
  /**
   * The **`locked`** read-only property of the ReadableStream interface returns whether or not the readable stream is locked to a reader.
   * 
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/locked)
   */
  locked: boolean;
  /**
   * The **`cancel()`** method of the ReadableStream interface returns a Promise that resolves when the stream is canceled.
   * 
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/cancel)
   */
  cancel: { [key: string]: any; };
  /**
   * The **`getReader()`** method of the ReadableStream interface creates a reader and locks the stream to it.
   * 
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/getReader)
   */
  getReader: { [key: string]: any; };
  /**
   * The **`pipeThrough()`** method of the ReadableStream interface provides a chainable way of piping the current stream through a transform stream or any other writable/readable pair.
   * 
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/pipeThrough)
   */
  pipeThrough: { [key: string]: any; };
  /**
   * The **`pipeTo()`** method of the ReadableStream interface pipes the current `ReadableStream` to a given WritableStream and returns a Promise that fulfills when the piping process completes successfully, or rejects if any errors were encountered.
   * 
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/pipeTo)
   */
  pipeTo: { [key: string]: any; };
  /**
   * The **`tee()`** method of the two-element array containing the two resulting branches as new ReadableStream instances.
   * 
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/ReadableStream/tee)
   */
  tee: { [key: string]: any; };
  values: { [key: string]: any; };
  asyncIterator6143: { [key: string]: any; };
}

export function GetActionLogExportDownloadResponseFromJSON(json: any): GetActionLogExportDownloadResponse {
  return GetActionLogExportDownloadResponseFromJSONTyped(json, false);
}

export function GetActionLogExportDownloadResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetActionLogExportDownloadResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'locked': json['locked'],
    'cancel': json['cancel'],
    'getReader': json['getReader'],
    'pipeThrough': json['pipeThrough'],
    'pipeTo': json['pipeTo'],
    'tee': json['tee'],
    'values': json['values'],
    'asyncIterator6143': json['__@asyncIterator@6143'],
  };
}

export function GetActionLogExportDownloadResponseToJSON(value?: GetActionLogExportDownloadResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'locked': value.locked,
    'cancel': value.cancel,
    'getReader': value.getReader,
    'pipeThrough': value.pipeThrough,
    'pipeTo': value.pipeTo,
    'tee': value.tee,
    'values': value.values,
    '__@asyncIterator@6143': value.asyncIterator6143,
  };
}

