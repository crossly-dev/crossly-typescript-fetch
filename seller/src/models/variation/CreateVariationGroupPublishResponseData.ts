import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupPublishResponseDataOutcomes,
  CreateVariationGroupPublishResponseDataOutcomesFromJSON,
  CreateVariationGroupPublishResponseDataOutcomesFromJSONTyped,
  CreateVariationGroupPublishResponseDataOutcomesToJSON,
} from './CreateVariationGroupPublishResponseDataOutcomes.ts';

export interface CreateVariationGroupPublishResponseData {
  outcomes: Array<CreateVariationGroupPublishResponseDataOutcomes>;
  published: number;
}

export function CreateVariationGroupPublishResponseDataFromJSON(json: any): CreateVariationGroupPublishResponseData {
  return CreateVariationGroupPublishResponseDataFromJSONTyped(json, false);
}

export function CreateVariationGroupPublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupPublishResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcomes': ((json['outcomes'] as Array<any>).map(CreateVariationGroupPublishResponseDataOutcomesFromJSON)),
    'published': json['published'],
  };
}

export function CreateVariationGroupPublishResponseDataToJSON(value?: CreateVariationGroupPublishResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcomes': ((value.outcomes as Array<any>).map(CreateVariationGroupPublishResponseDataOutcomesToJSON)),
    'published': value.published,
  };
}

