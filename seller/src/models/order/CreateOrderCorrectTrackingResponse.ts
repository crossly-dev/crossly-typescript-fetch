import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderCorrectTrackingResponse {
  orderId: string;
  platform: string;
  platformName: string;
  previousTrackingNumber: string;
  trackingNumber: string;
  carrier: string;
  /**
   * How it reaches the marketplace: overwritten, removed then resubmitted, or submitted fresh.
   */
  correction: CreateOrderCorrectTrackingResponseCorrectionEnum;
  /**
   * The queued job (or relayed command) carrying it.
   */
  jobId: string;
  message: string;
}

export enum CreateOrderCorrectTrackingResponseCorrectionEnum {
  Replace = 'replace',
  RemoveThenSubmit = 'remove_then_submit',
  Submit = 'submit'
}

export function CreateOrderCorrectTrackingResponseFromJSON(json: any): CreateOrderCorrectTrackingResponse {
  return CreateOrderCorrectTrackingResponseFromJSONTyped(json, false);
}

export function CreateOrderCorrectTrackingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCorrectTrackingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'platform': json['platform'],
    'platformName': json['platformName'],
    'previousTrackingNumber': json['previousTrackingNumber'],
    'trackingNumber': json['trackingNumber'],
    'carrier': json['carrier'],
    'correction': json['correction'],
    'jobId': json['jobId'],
    'message': json['message'],
  };
}

export function CreateOrderCorrectTrackingResponseToJSON(value?: CreateOrderCorrectTrackingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'platform': value.platform,
    'platformName': value.platformName,
    'previousTrackingNumber': value.previousTrackingNumber,
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'correction': value.correction,
    'jobId': value.jobId,
    'message': value.message,
  };
}

