import { exists, mapValues } from '../../runtime.ts';
/**
 * A QR code at the end (a verify link). The link itself should also be printed in a line, for anyone without a camera.
 */
export interface GetVaultMarketReportResponsePrintableQr {
  url: string;
  caption: string;
}

export function GetVaultMarketReportResponsePrintableQrFromJSON(json: any): GetVaultMarketReportResponsePrintableQr {
  return GetVaultMarketReportResponsePrintableQrFromJSONTyped(json, false);
}

export function GetVaultMarketReportResponsePrintableQrFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponsePrintableQr {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'caption': json['caption'],
  };
}

export function GetVaultMarketReportResponsePrintableQrToJSON(value?: GetVaultMarketReportResponsePrintableQr | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'caption': value.caption,
  };
}

