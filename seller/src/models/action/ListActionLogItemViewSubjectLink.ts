import { exists, mapValues } from '../../runtime.ts';
/**
 * Where the item lives in the app (listing editor, order page, ...).
 */
export interface ListActionLogItemViewSubjectLink {
  href: string;
  label: string;
  external: boolean;
}

export function ListActionLogItemViewSubjectLinkFromJSON(json: any): ListActionLogItemViewSubjectLink {
  return ListActionLogItemViewSubjectLinkFromJSONTyped(json, false);
}

export function ListActionLogItemViewSubjectLinkFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewSubjectLink {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'href': json['href'],
    'label': json['label'],
    'external': json['external'],
  };
}

export function ListActionLogItemViewSubjectLinkToJSON(value?: ListActionLogItemViewSubjectLink | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'href': value.href,
    'label': value.label,
    'external': value.external,
  };
}

