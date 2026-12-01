import { exists, mapValues } from '../../runtime.ts';
import {
  WithdrawnObject,
  WithdrawnObjectFromJSON,
  WithdrawnObjectFromJSONTyped,
  WithdrawnObjectToJSON,
} from '../common/WithdrawnObject.ts';

export interface DeleteDaoProposalResponse {
  data: WithdrawnObject;
}

export function DeleteDaoProposalResponseFromJSON(json: any): DeleteDaoProposalResponse {
  return DeleteDaoProposalResponseFromJSONTyped(json, false);
}

export function DeleteDaoProposalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDaoProposalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': WithdrawnObjectFromJSON(json['data']),
  };
}

export function DeleteDaoProposalResponseToJSON(value?: DeleteDaoProposalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': WithdrawnObjectToJSON(value.data),
  };
}

