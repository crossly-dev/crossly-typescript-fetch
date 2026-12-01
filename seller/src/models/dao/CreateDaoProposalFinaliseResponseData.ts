import { exists, mapValues } from '../../runtime.ts';
export interface CreateDaoProposalFinaliseResponseData {
  status: string;
  turnoutBps: number;
  approvalBps: number;
  quorumMet: boolean;
}

export function CreateDaoProposalFinaliseResponseDataFromJSON(json: any): CreateDaoProposalFinaliseResponseData {
  return CreateDaoProposalFinaliseResponseDataFromJSONTyped(json, false);
}

export function CreateDaoProposalFinaliseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalFinaliseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'turnoutBps': json['turnoutBps'],
    'approvalBps': json['approvalBps'],
    'quorumMet': json['quorumMet'],
  };
}

export function CreateDaoProposalFinaliseResponseDataToJSON(value?: CreateDaoProposalFinaliseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'turnoutBps': value.turnoutBps,
    'approvalBps': value.approvalBps,
    'quorumMet': value.quorumMet,
  };
}

