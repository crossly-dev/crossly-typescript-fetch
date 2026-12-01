import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestFromJSONTyped,
  CreateListingTagRenameRequestToJSON,
} from '../listing/CreateListingTagRenameRequest.ts';
import {
  CreateWorldExperienceAnalyticQueryResponseDataSeries,
  CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSON,
  CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSONTyped,
  CreateWorldExperienceAnalyticQueryResponseDataSeriesToJSON,
} from './CreateWorldExperienceAnalyticQueryResponseDataSeries.ts';

export interface CreateWorldExperienceAnalyticQueryResponseData {
  range: CreateListingTagRenameRequest;
  name: string;
  agg: CreateWorldExperienceAnalyticQueryResponseDataAggEnum;
  interval: string;
  groupBy?: string | null;
  series: Array<CreateWorldExperienceAnalyticQueryResponseDataSeries>;
}

export enum CreateWorldExperienceAnalyticQueryResponseDataAggEnum {
  Count = 'count',
  Players = 'players',
  Sum = 'sum',
  Avg = 'avg'
}

export function CreateWorldExperienceAnalyticQueryResponseDataFromJSON(json: any): CreateWorldExperienceAnalyticQueryResponseData {
  return CreateWorldExperienceAnalyticQueryResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceAnalyticQueryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAnalyticQueryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'range': CreateListingTagRenameRequestFromJSON(json['range']),
    'name': json['name'],
    'agg': json['agg'],
    'interval': json['interval'],
    'groupBy': !exists(json, 'groupBy') ? undefined : json['groupBy'],
    'series': ((json['series'] as Array<any>).map(CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSON)),
  };
}

export function CreateWorldExperienceAnalyticQueryResponseDataToJSON(value?: CreateWorldExperienceAnalyticQueryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'range': CreateListingTagRenameRequestToJSON(value.range),
    'name': value.name,
    'agg': value.agg,
    'interval': value.interval,
    'groupBy': value.groupBy,
    'series': ((value.series as Array<any>).map(CreateWorldExperienceAnalyticQueryResponseDataSeriesToJSON)),
  };
}

