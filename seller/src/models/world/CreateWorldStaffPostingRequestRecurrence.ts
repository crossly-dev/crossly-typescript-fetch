import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffPostingRequestRecurrence {
  freq: CreateWorldStaffPostingRequestRecurrenceFreqEnum;
  days?: Array<number>;
  until?: string | null;
  count?: number | null;
}

export enum CreateWorldStaffPostingRequestRecurrenceFreqEnum {
  Weekly = 'weekly',
  None = 'none'
}

export function CreateWorldStaffPostingRequestRecurrenceFromJSON(json: any): CreateWorldStaffPostingRequestRecurrence {
  return CreateWorldStaffPostingRequestRecurrenceFromJSONTyped(json, false);
}

export function CreateWorldStaffPostingRequestRecurrenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequestRecurrence {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'freq': json['freq'],
    'days': !exists(json, 'days') ? undefined : json['days'],
    'until': !exists(json, 'until') ? undefined : json['until'],
    'count': !exists(json, 'count') ? undefined : json['count'],
  };
}

export function CreateWorldStaffPostingRequestRecurrenceToJSON(value?: CreateWorldStaffPostingRequestRecurrence | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'freq': value.freq,
    'days': value.days,
    'until': value.until,
    'count': value.count,
  };
}

