import { exists, mapValues } from '../../runtime.ts';
export interface GetVariationGroupPublishPlanResponsePlans {
  platform: string;
  mode: GetVariationGroupPublishPlanResponsePlansModeEnum;
  /**
   * How many marketplace listings this produces. One when grouped; one per
   * option when separate — the number the seller should see before they
   * commit, not after.
   */
  listingsProduced: number;
  /**
   * Plain-language, shown in the publish dialog.
   */
  explanation: string;
}

export enum GetVariationGroupPublishPlanResponsePlansModeEnum {
  Separate = 'separate',
  Grouped = 'grouped'
}

export function GetVariationGroupPublishPlanResponsePlansFromJSON(json: any): GetVariationGroupPublishPlanResponsePlans {
  return GetVariationGroupPublishPlanResponsePlansFromJSONTyped(json, false);
}

export function GetVariationGroupPublishPlanResponsePlansFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVariationGroupPublishPlanResponsePlans {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'mode': json['mode'],
    'listingsProduced': json['listingsProduced'],
    'explanation': json['explanation'],
  };
}

export function GetVariationGroupPublishPlanResponsePlansToJSON(value?: GetVariationGroupPublishPlanResponsePlans | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'mode': value.mode,
    'listingsProduced': value.listingsProduced,
    'explanation': value.explanation,
  };
}

