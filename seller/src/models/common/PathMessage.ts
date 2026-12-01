import { exists, mapValues } from '../../runtime.ts';
export interface PathMessage {
  /**
   * Dotted path into the config (`format.raffle.drawAt`), for the editor to point at.
   */
  path: string;
  message: string;
}

export function PathMessageFromJSON(json: any): PathMessage {
  return PathMessageFromJSONTyped(json, false);
}

export function PathMessageFromJSONTyped(json: any, ignoreDiscriminator: boolean): PathMessage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'path': json['path'],
    'message': json['message'],
  };
}

export function PathMessageToJSON(value?: PathMessage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'path': value.path,
    'message': value.message,
  };
}

