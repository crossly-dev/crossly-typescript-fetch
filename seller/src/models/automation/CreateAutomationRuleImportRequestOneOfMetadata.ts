import { exists, mapValues } from '../../runtime.ts';
/**
 * Community-library metadata. Server ignores; UI may render.
 */
export interface CreateAutomationRuleImportRequestOneOfMetadata {
  author?: string;
  sourceUrl?: string;
  tags?: Array<string>;
}

export function CreateAutomationRuleImportRequestOneOfMetadataFromJSON(json: any): CreateAutomationRuleImportRequestOneOfMetadata {
  return CreateAutomationRuleImportRequestOneOfMetadataFromJSONTyped(json, false);
}

export function CreateAutomationRuleImportRequestOneOfMetadataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleImportRequestOneOfMetadata {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'author': !exists(json, 'author') ? undefined : json['author'],
    'sourceUrl': !exists(json, 'sourceUrl') ? undefined : json['sourceUrl'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
  };
}

export function CreateAutomationRuleImportRequestOneOfMetadataToJSON(value?: CreateAutomationRuleImportRequestOneOfMetadata | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'author': value.author,
    'sourceUrl': value.sourceUrl,
    'tags': value.tags,
  };
}

