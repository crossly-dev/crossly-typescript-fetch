import { exists, mapValues } from '../../runtime.ts';
/**
 * "Take me to …": the page the client opens now.
 */
export interface CreateBuyerAgentSessionActResponseNavigate {
  href: string;
  label: string;
}

export function CreateBuyerAgentSessionActResponseNavigateFromJSON(json: any): CreateBuyerAgentSessionActResponseNavigate {
  return CreateBuyerAgentSessionActResponseNavigateFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionActResponseNavigateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponseNavigate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'href': json['href'],
    'label': json['label'],
  };
}

export function CreateBuyerAgentSessionActResponseNavigateToJSON(value?: CreateBuyerAgentSessionActResponseNavigate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'href': value.href,
    'label': value.label,
  };
}

