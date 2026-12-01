import { exists, mapValues } from '../../runtime.ts';
/**
 * What happens to the tracking the marketplace holds.
 */
export interface CreateOrderLabelVoidResponseTracking {
  platform: string;
  platformName: string;
  outcome: CreateOrderLabelVoidResponseTrackingOutcomeEnum;
  message: string;
  /**
   * The order on the marketplace, when we can link to it.
   */
  platformOrderUrl?: string | null;
}

export enum CreateOrderLabelVoidResponseTrackingOutcomeEnum {
  NotSubmitted = 'not_submitted',
  RemovalQueued = 'removal_queued',
  ReplaceOnNextLabel = 'replace_on_next_label',
  UpdateManually = 'update_manually'
}

export function CreateOrderLabelVoidResponseTrackingFromJSON(json: any): CreateOrderLabelVoidResponseTracking {
  return CreateOrderLabelVoidResponseTrackingFromJSONTyped(json, false);
}

export function CreateOrderLabelVoidResponseTrackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelVoidResponseTracking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'platformName': json['platformName'],
    'outcome': json['outcome'],
    'message': json['message'],
    'platformOrderUrl': !exists(json, 'platformOrderUrl') ? undefined : json['platformOrderUrl'],
  };
}

export function CreateOrderLabelVoidResponseTrackingToJSON(value?: CreateOrderLabelVoidResponseTracking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'platformName': value.platformName,
    'outcome': value.outcome,
    'message': value.message,
    'platformOrderUrl': value.platformOrderUrl,
  };
}

