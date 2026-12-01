import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareAutoInvestRunResponse {
  runKey: string;
  budgetCents: number;
  spentCents: number;
  carryCents: number;
  status: string;
  lines: Array<{ [key: string]: any; }>;
}

export function CreateVaultMarketShareAutoInvestRunResponseFromJSON(json: any): CreateVaultMarketShareAutoInvestRunResponse {
  return CreateVaultMarketShareAutoInvestRunResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketShareAutoInvestRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareAutoInvestRunResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runKey': json['runKey'],
    'budgetCents': json['budgetCents'],
    'spentCents': json['spentCents'],
    'carryCents': json['carryCents'],
    'status': json['status'],
    'lines': json['lines'],
  };
}

export function CreateVaultMarketShareAutoInvestRunResponseToJSON(value?: CreateVaultMarketShareAutoInvestRunResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runKey': value.runKey,
    'budgetCents': value.budgetCents,
    'spentCents': value.spentCents,
    'carryCents': value.carryCents,
    'status': value.status,
    'lines': value.lines,
  };
}

