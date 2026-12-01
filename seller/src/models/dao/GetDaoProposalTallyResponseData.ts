import { exists, mapValues } from '../../runtime.ts';
export interface GetDaoProposalTallyResponseData {
  powerFor: string;
  powerAgainst: string;
  powerAbstain: string;
  totalVotingPower: string;
  turnoutBps: number;
  approvalBps: number;
  quorumMet: boolean;
  passed: boolean;
}

export function GetDaoProposalTallyResponseDataFromJSON(json: any): GetDaoProposalTallyResponseData {
  return GetDaoProposalTallyResponseDataFromJSONTyped(json, false);
}

export function GetDaoProposalTallyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoProposalTallyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'powerFor': json['powerFor'],
    'powerAgainst': json['powerAgainst'],
    'powerAbstain': json['powerAbstain'],
    'totalVotingPower': json['totalVotingPower'],
    'turnoutBps': json['turnoutBps'],
    'approvalBps': json['approvalBps'],
    'quorumMet': json['quorumMet'],
    'passed': json['passed'],
  };
}

export function GetDaoProposalTallyResponseDataToJSON(value?: GetDaoProposalTallyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'powerFor': value.powerFor,
    'powerAgainst': value.powerAgainst,
    'powerAbstain': value.powerAbstain,
    'totalVotingPower': value.totalVotingPower,
    'turnoutBps': value.turnoutBps,
    'approvalBps': value.approvalBps,
    'quorumMet': value.quorumMet,
    'passed': value.passed,
  };
}

