import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexMethodologyResponseGovernance {
  committeeQuorum: number;
  tools: Array<string>;
  consultationDays: number;
  conflicts: string;
  complaints: string;
}

export function GetVaultMarketIndexMethodologyResponseGovernanceFromJSON(json: any): GetVaultMarketIndexMethodologyResponseGovernance {
  return GetVaultMarketIndexMethodologyResponseGovernanceFromJSONTyped(json, false);
}

export function GetVaultMarketIndexMethodologyResponseGovernanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseGovernance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'committeeQuorum': json['committeeQuorum'],
    'tools': json['tools'],
    'consultationDays': json['consultationDays'],
    'conflicts': json['conflicts'],
    'complaints': json['complaints'],
  };
}

export function GetVaultMarketIndexMethodologyResponseGovernanceToJSON(value?: GetVaultMarketIndexMethodologyResponseGovernance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'committeeQuorum': value.committeeQuorum,
    'tools': value.tools,
    'consultationDays': value.consultationDays,
    'conflicts': value.conflicts,
    'complaints': value.complaints,
  };
}

