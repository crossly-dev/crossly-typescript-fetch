import { exists, mapValues } from '../../runtime.ts';
export interface LineMessage {
  /**
   * 1-based line in the source, when there is one.
   */
  line?: number | null;
  message: string;
}

export function LineMessageFromJSON(json: any): LineMessage {
  return LineMessageFromJSONTyped(json, false);
}

export function LineMessageFromJSONTyped(json: any, ignoreDiscriminator: boolean): LineMessage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': !exists(json, 'line') ? undefined : json['line'],
    'message': json['message'],
  };
}

export function LineMessageToJSON(value?: LineMessage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': value.line,
    'message': value.message,
  };
}

