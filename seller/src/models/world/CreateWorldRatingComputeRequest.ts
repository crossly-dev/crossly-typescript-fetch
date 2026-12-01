import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldRatingComputeRequest {
  answers: { [key: string]: any; };
}

export function CreateWorldRatingComputeRequestFromJSON(json: any): CreateWorldRatingComputeRequest {
  return CreateWorldRatingComputeRequestFromJSONTyped(json, false);
}

export function CreateWorldRatingComputeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldRatingComputeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'answers': json['answers'],
  };
}

export function CreateWorldRatingComputeRequestToJSON(value?: CreateWorldRatingComputeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'answers': value.answers,
  };
}

