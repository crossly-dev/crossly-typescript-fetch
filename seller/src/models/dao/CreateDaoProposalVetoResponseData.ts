import { exists, mapValues } from '../../runtime.ts';
export interface CreateDaoProposalVetoResponseData {
  vetoed: boolean;
}

export function CreateDaoProposalVetoResponseDataFromJSON(json: any): CreateDaoProposalVetoResponseData {
  return CreateDaoProposalVetoResponseDataFromJSONTyped(json, false);
}

export function CreateDaoProposalVetoResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVetoResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vetoed': json['vetoed'],
  };
}

export function CreateDaoProposalVetoResponseDataToJSON(value?: CreateDaoProposalVetoResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vetoed': value.vetoed,
  };
}

