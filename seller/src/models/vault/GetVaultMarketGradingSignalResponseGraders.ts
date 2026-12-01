import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketGradingSignalResponseGraders {
  graderSlug: string;
  graderName: string;
  costCents?: number | null;
  via?: GetVaultMarketGradingSignalResponseGradersViaEnum;
  runId?: string | null;
  breakEvenGradeKey?: string | null;
  worthIt?: boolean | null;
}

export enum GetVaultMarketGradingSignalResponseGradersViaEnum {
  Single = 'single',
  Run = 'run'
}

export function GetVaultMarketGradingSignalResponseGradersFromJSON(json: any): GetVaultMarketGradingSignalResponseGraders {
  return GetVaultMarketGradingSignalResponseGradersFromJSONTyped(json, false);
}

export function GetVaultMarketGradingSignalResponseGradersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingSignalResponseGraders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'costCents': !exists(json, 'costCents') ? undefined : json['costCents'],
    'via': !exists(json, 'via') ? undefined : json['via'],
    'runId': !exists(json, 'runId') ? undefined : json['runId'],
    'breakEvenGradeKey': !exists(json, 'breakEvenGradeKey') ? undefined : json['breakEvenGradeKey'],
    'worthIt': !exists(json, 'worthIt') ? undefined : json['worthIt'],
  };
}

export function GetVaultMarketGradingSignalResponseGradersToJSON(value?: GetVaultMarketGradingSignalResponseGraders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'costCents': value.costCents,
    'via': value.via,
    'runId': value.runId,
    'breakEvenGradeKey': value.breakEvenGradeKey,
    'worthIt': value.worthIt,
  };
}

