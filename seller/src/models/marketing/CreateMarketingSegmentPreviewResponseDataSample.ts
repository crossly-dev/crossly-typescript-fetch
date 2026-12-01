import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketingSegmentPreviewResponseDataSample {
  handle?: string | null;
  email?: string | null;
  name?: string | null;
  subscribed: boolean;
}

export function CreateMarketingSegmentPreviewResponseDataSampleFromJSON(json: any): CreateMarketingSegmentPreviewResponseDataSample {
  return CreateMarketingSegmentPreviewResponseDataSampleFromJSONTyped(json, false);
}

export function CreateMarketingSegmentPreviewResponseDataSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSegmentPreviewResponseDataSample {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'subscribed': json['subscribed'],
  };
}

export function CreateMarketingSegmentPreviewResponseDataSampleToJSON(value?: CreateMarketingSegmentPreviewResponseDataSample | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'email': value.email,
    'name': value.name,
    'subscribed': value.subscribed,
  };
}

