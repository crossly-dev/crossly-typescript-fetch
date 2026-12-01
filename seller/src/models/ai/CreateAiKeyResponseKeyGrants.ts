import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiKeyResponseKeyGrants {
  /**
   * An AI action id, 'image-generate', or '*' (All).
   */
  scope: string;
  /**
   * Lower runs first: 1 = primary, 2 = first fallback…
   */
  priority: number;
  model?: string | null;
}

export function CreateAiKeyResponseKeyGrantsFromJSON(json: any): CreateAiKeyResponseKeyGrants {
  return CreateAiKeyResponseKeyGrantsFromJSONTyped(json, false);
}

export function CreateAiKeyResponseKeyGrantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyResponseKeyGrants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scope': json['scope'],
    'priority': json['priority'],
    'model': !exists(json, 'model') ? undefined : json['model'],
  };
}

export function CreateAiKeyResponseKeyGrantsToJSON(value?: CreateAiKeyResponseKeyGrants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scope': value.scope,
    'priority': value.priority,
    'model': value.model,
  };
}

