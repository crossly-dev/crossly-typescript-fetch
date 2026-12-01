import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceExperimentResponseDataMetrics,
  GetWorldExperienceExperimentResponseDataMetricsFromJSON,
  GetWorldExperienceExperimentResponseDataMetricsFromJSONTyped,
  GetWorldExperienceExperimentResponseDataMetricsToJSON,
} from './GetWorldExperienceExperimentResponseDataMetrics.ts';
import {
  GetWorldExperienceExperimentResponseDataSampleSize,
  GetWorldExperienceExperimentResponseDataSampleSizeFromJSON,
  GetWorldExperienceExperimentResponseDataSampleSizeFromJSONTyped,
  GetWorldExperienceExperimentResponseDataSampleSizeToJSON,
} from './GetWorldExperienceExperimentResponseDataSampleSize.ts';
import {
  ListWorldExperienceExperimentsItem,
  ListWorldExperienceExperimentsItemFromJSON,
  ListWorldExperienceExperimentsItemFromJSONTyped,
  ListWorldExperienceExperimentsItemToJSON,
} from './ListWorldExperienceExperimentsItem.ts';

export interface GetWorldExperienceExperimentResponseData {
  experiment: ListWorldExperienceExperimentsItem;
  computedAt: string;
  metrics: Array<GetWorldExperienceExperimentResponseDataMetrics>;
  sampleSize: GetWorldExperienceExperimentResponseDataSampleSize;
}

export function GetWorldExperienceExperimentResponseDataFromJSON(json: any): GetWorldExperienceExperimentResponseData {
  return GetWorldExperienceExperimentResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceExperimentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceExperimentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experiment': ListWorldExperienceExperimentsItemFromJSON(json['experiment']),
    'computedAt': json['computedAt'],
    'metrics': ((json['metrics'] as Array<any>).map(GetWorldExperienceExperimentResponseDataMetricsFromJSON)),
    'sampleSize': GetWorldExperienceExperimentResponseDataSampleSizeFromJSON(json['sampleSize']),
  };
}

export function GetWorldExperienceExperimentResponseDataToJSON(value?: GetWorldExperienceExperimentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experiment': ListWorldExperienceExperimentsItemToJSON(value.experiment),
    'computedAt': value.computedAt,
    'metrics': ((value.metrics as Array<any>).map(GetWorldExperienceExperimentResponseDataMetricsToJSON)),
    'sampleSize': GetWorldExperienceExperimentResponseDataSampleSizeToJSON(value.sampleSize),
  };
}

