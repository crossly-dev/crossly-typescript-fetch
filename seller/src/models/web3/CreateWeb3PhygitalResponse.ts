import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3PhygitalResponsePhygital,
  CreateWeb3PhygitalResponsePhygitalFromJSON,
  CreateWeb3PhygitalResponsePhygitalFromJSONTyped,
  CreateWeb3PhygitalResponsePhygitalToJSON,
} from './CreateWeb3PhygitalResponsePhygital.ts';

export interface CreateWeb3PhygitalResponse {
  phygital: CreateWeb3PhygitalResponsePhygital;
}

export function CreateWeb3PhygitalResponseFromJSON(json: any): CreateWeb3PhygitalResponse {
  return CreateWeb3PhygitalResponseFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'phygital': CreateWeb3PhygitalResponsePhygitalFromJSON(json['phygital']),
  };
}

export function CreateWeb3PhygitalResponseToJSON(value?: CreateWeb3PhygitalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'phygital': CreateWeb3PhygitalResponsePhygitalToJSON(value.phygital),
  };
}

