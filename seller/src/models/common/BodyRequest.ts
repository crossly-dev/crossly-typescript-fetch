import { exists, mapValues } from '../../runtime.ts';
export interface BodyRequest {
  body: string;
}

export function BodyRequestFromJSON(json: any): BodyRequest {
  return BodyRequestFromJSONTyped(json, false);
}

export function BodyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): BodyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
  };
}

export function BodyRequestToJSON(value?: BodyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
  };
}

