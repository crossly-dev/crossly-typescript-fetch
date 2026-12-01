import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryAdjustResponseDataCascade {
  syncedPlatforms?: Array<string> | null;
  relistPlatforms?: Array<string> | null;
  restockPromptsCreated?: number | null;
  restockPromptIds?: Array<string> | null;
  reactivateJobs?: number | null;
  bulkJobId?: string | null;
  failed?: boolean | null;
  error?: string | null;
}

export function CreateInventoryAdjustResponseDataCascadeFromJSON(json: any): CreateInventoryAdjustResponseDataCascade {
  return CreateInventoryAdjustResponseDataCascadeFromJSONTyped(json, false);
}

export function CreateInventoryAdjustResponseDataCascadeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryAdjustResponseDataCascade {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'syncedPlatforms': !exists(json, 'syncedPlatforms') ? undefined : json['syncedPlatforms'],
    'relistPlatforms': !exists(json, 'relistPlatforms') ? undefined : json['relistPlatforms'],
    'restockPromptsCreated': !exists(json, 'restockPromptsCreated') ? undefined : json['restockPromptsCreated'],
    'restockPromptIds': !exists(json, 'restockPromptIds') ? undefined : json['restockPromptIds'],
    'reactivateJobs': !exists(json, 'reactivateJobs') ? undefined : json['reactivateJobs'],
    'bulkJobId': !exists(json, 'bulkJobId') ? undefined : json['bulkJobId'],
    'failed': !exists(json, 'failed') ? undefined : json['failed'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateInventoryAdjustResponseDataCascadeToJSON(value?: CreateInventoryAdjustResponseDataCascade | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'syncedPlatforms': value.syncedPlatforms,
    'relistPlatforms': value.relistPlatforms,
    'restockPromptsCreated': value.restockPromptsCreated,
    'restockPromptIds': value.restockPromptIds,
    'reactivateJobs': value.reactivateJobs,
    'bulkJobId': value.bulkJobId,
    'failed': value.failed,
    'error': value.error,
  };
}

