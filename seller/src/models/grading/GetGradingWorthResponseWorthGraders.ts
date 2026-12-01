import { exists, mapValues } from '../../runtime.ts';
export interface GetGradingWorthResponseWorthGraders {
  rawCents?: number | null;
  costCents: number;
  outcomes: Array<{ [key: string]: any; }>;
  breakEvenGradeKey?: string | null;
  graderSlug: string;
  graderName: string;
  via: GetGradingWorthResponseWorthGradersViaEnum;
  runId?: string | null;
}

export enum GetGradingWorthResponseWorthGradersViaEnum {
  Single = 'single',
  Run = 'run'
}

export function GetGradingWorthResponseWorthGradersFromJSON(json: any): GetGradingWorthResponseWorthGraders {
  return GetGradingWorthResponseWorthGradersFromJSONTyped(json, false);
}

export function GetGradingWorthResponseWorthGradersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingWorthResponseWorthGraders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rawCents': !exists(json, 'rawCents') ? undefined : json['rawCents'],
    'costCents': json['costCents'],
    'outcomes': json['outcomes'],
    'breakEvenGradeKey': !exists(json, 'breakEvenGradeKey') ? undefined : json['breakEvenGradeKey'],
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'via': json['via'],
    'runId': !exists(json, 'runId') ? undefined : json['runId'],
  };
}

export function GetGradingWorthResponseWorthGradersToJSON(value?: GetGradingWorthResponseWorthGraders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rawCents': value.rawCents,
    'costCents': value.costCents,
    'outcomes': value.outcomes,
    'breakEvenGradeKey': value.breakEvenGradeKey,
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'via': value.via,
    'runId': value.runId,
  };
}

