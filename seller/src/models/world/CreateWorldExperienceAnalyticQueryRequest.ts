import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceAnalyticQueryRequest {
  name: string;
  from?: string;
  to?: string;
  agg?: CreateWorldExperienceAnalyticQueryRequestAggEnum;
  groupBy?: string;
  interval?: CreateWorldExperienceAnalyticQueryRequestIntervalEnum;
}

export enum CreateWorldExperienceAnalyticQueryRequestAggEnum {
  Count = 'count',
  Players = 'players',
  Sum = 'sum',
  Avg = 'avg'
}/**
*/
export enum CreateWorldExperienceAnalyticQueryRequestIntervalEnum {
  Day = 'day',
  Hour = 'hour'
}

export function CreateWorldExperienceAnalyticQueryRequestFromJSON(json: any): CreateWorldExperienceAnalyticQueryRequest {
  return CreateWorldExperienceAnalyticQueryRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceAnalyticQueryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAnalyticQueryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'from': !exists(json, 'from') ? undefined : json['from'],
    'to': !exists(json, 'to') ? undefined : json['to'],
    'agg': !exists(json, 'agg') ? undefined : json['agg'],
    'groupBy': !exists(json, 'groupBy') ? undefined : json['groupBy'],
    'interval': !exists(json, 'interval') ? undefined : json['interval'],
  };
}

export function CreateWorldExperienceAnalyticQueryRequestToJSON(value?: CreateWorldExperienceAnalyticQueryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'from': value.from,
    'to': value.to,
    'agg': value.agg,
    'groupBy': value.groupBy,
    'interval': value.interval,
  };
}

