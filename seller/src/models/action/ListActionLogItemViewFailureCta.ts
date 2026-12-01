import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemViewFailureCta {
  kind: ListActionLogItemViewFailureCtaKindEnum;
  label: string;
  href?: string | null;
}

export enum ListActionLogItemViewFailureCtaKindEnum {
  Reconnect = 'reconnect',
  Retry = 'retry',
  EditListing = 'edit_listing',
  OpenJob = 'open_job',
  Upgrade = 'upgrade',
  OpenSettings = 'open_settings',
  OpenLink = 'open_link'
}

export function ListActionLogItemViewFailureCtaFromJSON(json: any): ListActionLogItemViewFailureCta {
  return ListActionLogItemViewFailureCtaFromJSONTyped(json, false);
}

export function ListActionLogItemViewFailureCtaFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewFailureCta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
    'href': !exists(json, 'href') ? undefined : json['href'],
  };
}

export function ListActionLogItemViewFailureCtaToJSON(value?: ListActionLogItemViewFailureCta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'label': value.label,
    'href': value.href,
  };
}

