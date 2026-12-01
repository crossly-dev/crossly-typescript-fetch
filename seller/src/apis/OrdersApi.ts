import * as runtime from '../runtime.ts';
import {
  CreateLiveShipmentShipRequest,
  CreateLiveShipmentShipRequestFromJSON,
  CreateLiveShipmentShipRequestToJSON,
  CreateLiveShipmentShipResponse,
  CreateLiveShipmentShipResponseFromJSON,
  CreateLiveShipmentShipResponseToJSON,
  CreateOrderBulkCancelRequest,
  CreateOrderBulkCancelRequestFromJSON,
  CreateOrderBulkCancelRequestToJSON,
  CreateOrderBulkCancelResponse,
  CreateOrderBulkCancelResponseFromJSON,
  CreateOrderBulkCancelResponseToJSON,
  CreateOrderBulkDeleteRequest,
  CreateOrderBulkDeleteRequestFromJSON,
  CreateOrderBulkDeleteRequestToJSON,
  CreateOrderBulkDeleteResponse,
  CreateOrderBulkDeleteResponseFromJSON,
  CreateOrderBulkDeleteResponseToJSON,
  CreateOrderBulkExportRequest,
  CreateOrderBulkExportRequestFromJSON,
  CreateOrderBulkExportRequestToJSON,
  CreateOrderBulkMarkCompletedResponse,
  CreateOrderBulkMarkCompletedResponseFromJSON,
  CreateOrderBulkMarkCompletedResponseToJSON,
  CreateOrderBulkMarkDisputedRequest,
  CreateOrderBulkMarkDisputedRequestFromJSON,
  CreateOrderBulkMarkDisputedRequestToJSON,
  CreateOrderBulkMarkShippedRequest,
  CreateOrderBulkMarkShippedRequestFromJSON,
  CreateOrderBulkMarkShippedRequestToJSON,
  CreateOrderBulkMarkShippedResponse,
  CreateOrderBulkMarkShippedResponseFromJSON,
  CreateOrderBulkMarkShippedResponseToJSON,
  CreateOrderBulkMessageRequest,
  CreateOrderBulkMessageRequestFromJSON,
  CreateOrderBulkMessageRequestToJSON,
  CreateOrderBulkMessageResponse,
  CreateOrderBulkMessageResponseFromJSON,
  CreateOrderBulkMessageResponseToJSON,
  CreateOrderBulkReprintLabelRequest,
  CreateOrderBulkReprintLabelRequestFromJSON,
  CreateOrderBulkReprintLabelRequestToJSON,
  CreateOrderCancelRequest,
  CreateOrderCancelRequestFromJSON,
  CreateOrderCancelRequestToJSON,
  CreateOrderCancelRequestRespondRequest,
  CreateOrderCancelRequestRespondRequestFromJSON,
  CreateOrderCancelRequestRespondRequestToJSON,
  CreateOrderCancelRequestRespondResponse,
  CreateOrderCancelRequestRespondResponseFromJSON,
  CreateOrderCancelRequestRespondResponseToJSON,
  CreateOrderCancelResponse,
  CreateOrderCancelResponseFromJSON,
  CreateOrderCancelResponseToJSON,
  CreateOrderCorrectTrackingRequest,
  CreateOrderCorrectTrackingRequestFromJSON,
  CreateOrderCorrectTrackingRequestToJSON,
  CreateOrderCorrectTrackingResponse,
  CreateOrderCorrectTrackingResponseFromJSON,
  CreateOrderCorrectTrackingResponseToJSON,
  CreateOrderDisputeRequest,
  CreateOrderDisputeRequestFromJSON,
  CreateOrderDisputeRequestToJSON,
  CreateOrderDisputeResponse,
  CreateOrderDisputeResponseFromJSON,
  CreateOrderDisputeResponseToJSON,
  CreateOrderImportRequest,
  CreateOrderImportRequestFromJSON,
  CreateOrderImportRequestToJSON,
  CreateOrderImportResponse,
  CreateOrderImportResponseFromJSON,
  CreateOrderImportResponseToJSON,
  CreateOrderLabelPrintRequest,
  CreateOrderLabelPrintRequestFromJSON,
  CreateOrderLabelPrintRequestToJSON,
  CreateOrderLabelPrintResponse,
  CreateOrderLabelPrintResponseFromJSON,
  CreateOrderLabelPrintResponseToJSON,
  CreateOrderLabelRequest,
  CreateOrderLabelRequestFromJSON,
  CreateOrderLabelRequestToJSON,
  CreateOrderLabelResponse,
  CreateOrderLabelResponseFromJSON,
  CreateOrderLabelResponseToJSON,
  CreateOrderLabelVoidResponse,
  CreateOrderLabelVoidResponseFromJSON,
  CreateOrderLabelVoidResponseToJSON,
  CreateOrderLinkListingRequest,
  CreateOrderLinkListingRequestFromJSON,
  CreateOrderLinkListingRequestToJSON,
  CreateOrderLinkListingResponse,
  CreateOrderLinkListingResponseFromJSON,
  CreateOrderLinkListingResponseToJSON,
  CreateOrderMessageRequest,
  CreateOrderMessageRequestFromJSON,
  CreateOrderMessageRequestToJSON,
  CreateOrderMessageResponse,
  CreateOrderMessageResponseFromJSON,
  CreateOrderMessageResponseToJSON,
  CreateOrderOrderChatRequest,
  CreateOrderOrderChatRequestFromJSON,
  CreateOrderOrderChatRequestToJSON,
  CreateOrderPackScanRequest,
  CreateOrderPackScanRequestFromJSON,
  CreateOrderPackScanRequestToJSON,
  CreateOrderPackScanResponse,
  CreateOrderPackScanResponseFromJSON,
  CreateOrderPackScanResponseToJSON,
  CreateOrderPickupLabelRequest,
  CreateOrderPickupLabelRequestFromJSON,
  CreateOrderPickupLabelRequestToJSON,
  CreateOrderPickupLabelResponse,
  CreateOrderPickupLabelResponseFromJSON,
  CreateOrderPickupLabelResponseToJSON,
  CreateOrderPickupRequest,
  CreateOrderPickupRequestFromJSON,
  CreateOrderPickupRequestToJSON,
  CreateOrderPickupResponse,
  CreateOrderPickupResponseFromJSON,
  CreateOrderPickupResponseToJSON,
  CreateOrderPlatformLabelPullResponse,
  CreateOrderPlatformLabelPullResponseFromJSON,
  CreateOrderPlatformLabelPullResponseToJSON,
  CreateOrderPlatformLabelPurchaseResponse,
  CreateOrderPlatformLabelPurchaseResponseFromJSON,
  CreateOrderPlatformLabelPurchaseResponseToJSON,
  CreateOrderPlatformLabelQuoteResponse,
  CreateOrderPlatformLabelQuoteResponseFromJSON,
  CreateOrderPlatformLabelQuoteResponseToJSON,
  CreateOrderPullPlatformLabelResponse,
  CreateOrderPullPlatformLabelResponseFromJSON,
  CreateOrderPullPlatformLabelResponseToJSON,
  CreateOrderRateRequest,
  CreateOrderRateRequestFromJSON,
  CreateOrderRateRequestToJSON,
  CreateOrderRateResponse,
  CreateOrderRateResponseFromJSON,
  CreateOrderRateResponseToJSON,
  CreateOrderRefundByIdRequest,
  CreateOrderRefundByIdRequestFromJSON,
  CreateOrderRefundByIdRequestToJSON,
  CreateOrderRefundByIdResponse,
  CreateOrderRefundByIdResponseFromJSON,
  CreateOrderRefundByIdResponseToJSON,
  CreateOrderRefundRequest,
  CreateOrderRefundRequestFromJSON,
  CreateOrderRefundRequestToJSON,
  CreateOrderRefundResolveRequest,
  CreateOrderRefundResolveRequestFromJSON,
  CreateOrderRefundResolveRequestToJSON,
  CreateOrderRefundResponse,
  CreateOrderRefundResponseFromJSON,
  CreateOrderRefundResponseToJSON,
  CreateOrderScanFormRequest,
  CreateOrderScanFormRequestFromJSON,
  CreateOrderScanFormRequestToJSON,
  CreateOrderScanFormResponse,
  CreateOrderScanFormResponseFromJSON,
  CreateOrderScanFormResponseToJSON,
  CreateOrderShipGroupLabelRequest,
  CreateOrderShipGroupLabelRequestFromJSON,
  CreateOrderShipGroupLabelRequestToJSON,
  CreateOrderShipGroupLabelResponse,
  CreateOrderShipGroupLabelResponseFromJSON,
  CreateOrderShipGroupLabelResponseToJSON,
  CreateOrderTrackingRequest,
  CreateOrderTrackingRequestFromJSON,
  CreateOrderTrackingRequestToJSON,
  CreateOrderTrackingResponse,
  CreateOrderTrackingResponseFromJSON,
  CreateOrderTrackingResponseToJSON,
  CreateOrderWhatnotLabelRequest,
  CreateOrderWhatnotLabelRequestFromJSON,
  CreateOrderWhatnotLabelRequestToJSON,
  CreateOrderWhatnotLabelResponse,
  CreateOrderWhatnotLabelResponseFromJSON,
  CreateOrderWhatnotLabelResponseToJSON,
  CreateOrderWhatnotPackageQuoteResponse,
  CreateOrderWhatnotPackageQuoteResponseFromJSON,
  CreateOrderWhatnotPackageQuoteResponseToJSON,
  CreateOrderWhatnotPackageRequest,
  CreateOrderWhatnotPackageRequestFromJSON,
  CreateOrderWhatnotPackageRequestToJSON,
  CreateRentalClaimRequest,
  CreateRentalClaimRequestFromJSON,
  CreateRentalClaimRequestToJSON,
  CreateRentalExtensionDecideRequest,
  CreateRentalExtensionDecideRequestFromJSON,
  CreateRentalExtensionDecideRequestToJSON,
  CreateRentalExtensionDecideResponse,
  CreateRentalExtensionDecideResponseFromJSON,
  CreateRentalExtensionDecideResponseToJSON,
  CreateRentalInspectRequest,
  CreateRentalInspectRequestFromJSON,
  CreateRentalInspectRequestToJSON,
  CreateRentalShippedRequest,
  CreateRentalShippedRequestFromJSON,
  CreateRentalShippedRequestToJSON,
  GetDeviceScaleResponse,
  GetDeviceScaleResponseFromJSON,
  GetDeviceScaleResponseToJSON,
  GetOrderCancelEligibilityResponse,
  GetOrderCancelEligibilityResponseFromJSON,
  GetOrderCancelEligibilityResponseToJSON,
  GetOrderCancelRequestResponse,
  GetOrderCancelRequestResponseFromJSON,
  GetOrderCancelRequestResponseToJSON,
  GetOrderDeliveryPhotoResponse,
  GetOrderDeliveryPhotoResponseFromJSON,
  GetOrderDeliveryPhotoResponseToJSON,
  GetOrderEvidenceResponse,
  GetOrderEvidenceResponseFromJSON,
  GetOrderEvidenceResponseToJSON,
  GetOrderOrderChatResponse,
  GetOrderOrderChatResponseFromJSON,
  GetOrderOrderChatResponseToJSON,
  GetOrderPickListResponse,
  GetOrderPickListResponseFromJSON,
  GetOrderPickListResponseToJSON,
  GetOrderPlatformLabelOptionResponse,
  GetOrderPlatformLabelOptionResponseFromJSON,
  GetOrderPlatformLabelOptionResponseToJSON,
  GetOrderProofOfDeliveryResponse,
  GetOrderProofOfDeliveryResponseFromJSON,
  GetOrderProofOfDeliveryResponseToJSON,
  GetOrderRefundOptionResponse,
  GetOrderRefundOptionResponseFromJSON,
  GetOrderRefundOptionResponseToJSON,
  GetOrderResponse,
  GetOrderResponseFromJSON,
  GetOrderResponseToJSON,
  GetOrderSalesTaxResponse,
  GetOrderSalesTaxResponseFromJSON,
  GetOrderSalesTaxResponseToJSON,
  GetOrderScanFormResponse,
  GetOrderScanFormResponseFromJSON,
  GetOrderScanFormResponseToJSON,
  GetOrderShipGroupResponse,
  GetOrderShipGroupResponseFromJSON,
  GetOrderShipGroupResponseToJSON,
  GetOrderShipmentResponse,
  GetOrderShipmentResponseFromJSON,
  GetOrderShipmentResponseToJSON,
  GetOrderShippingProtectionResponse,
  GetOrderShippingProtectionResponseFromJSON,
  GetOrderShippingProtectionResponseToJSON,
  GetOrderSuggestedParcelResponse,
  GetOrderSuggestedParcelResponseFromJSON,
  GetOrderSuggestedParcelResponseToJSON,
  GetOrderWhatnotShipmentResponse,
  GetOrderWhatnotShipmentResponseFromJSON,
  GetOrderWhatnotShipmentResponseToJSON,
  GetRentalCalendarResponse,
  GetRentalCalendarResponseFromJSON,
  GetRentalCalendarResponseToJSON,
  GetRentalInventoryResponse,
  GetRentalInventoryResponseFromJSON,
  GetRentalInventoryResponseToJSON,
  GetRentalResponse,
  GetRentalResponseFromJSON,
  GetRentalResponseToJSON,
  ListLayawaysResponse,
  ListLayawaysResponseFromJSON,
  ListLayawaysResponseToJSON,
  ListLiveShipmentsResponse,
  ListLiveShipmentsResponseFromJSON,
  ListLiveShipmentsResponseToJSON,
  ListLiveStreamVaultFulfilmentResponse,
  ListLiveStreamVaultFulfilmentResponseFromJSON,
  ListLiveStreamVaultFulfilmentResponseToJSON,
  ListOrderCancelRequestsResponse,
  ListOrderCancelRequestsResponseFromJSON,
  ListOrderCancelRequestsResponseToJSON,
  ListOrderPickupReadyResponse,
  ListOrderPickupReadyResponseFromJSON,
  ListOrderPickupReadyResponseToJSON,
  ListOrderPickupsResponse,
  ListOrderPickupsResponseFromJSON,
  ListOrderPickupsResponseToJSON,
  ListOrderRefundsItem,
  ListOrderRefundsItemFromJSON,
  ListOrderRefundsItemToJSON,
  ListOrderRefundsResponse,
  ListOrderRefundsResponseFromJSON,
  ListOrderRefundsResponseToJSON,
  ListOrderScanFormsResponse,
  ListOrderScanFormsResponseFromJSON,
  ListOrderScanFormsResponseToJSON,
  ListOrderShipGroupsResponse,
  ListOrderShipGroupsResponseFromJSON,
  ListOrderShipGroupsResponseToJSON,
  ListOrderUnitsResponse,
  ListOrderUnitsResponseFromJSON,
  ListOrderUnitsResponseToJSON,
  ListOrdersResponse,
  ListOrdersResponseFromJSON,
  ListOrdersResponseToJSON,
  ListRentalHistoryResponse,
  ListRentalHistoryResponseFromJSON,
  ListRentalHistoryResponseToJSON,
  ListRentalsResponse,
  ListRentalsResponseFromJSON,
  ListRentalsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  RentalResponse,
  RentalResponseFromJSON,
  RentalResponseToJSON,
  UpdateOrderAssigneeByIdResponse,
  UpdateOrderAssigneeByIdResponseFromJSON,
  UpdateOrderAssigneeByIdResponseToJSON,
  UpdateOrderAssigneeResponse,
  UpdateOrderAssigneeResponseFromJSON,
  UpdateOrderAssigneeResponseToJSON,
  UpdateOrderRequest,
  UpdateOrderRequestFromJSON,
  UpdateOrderRequestToJSON,
  UpdateOrderResponse,
  UpdateOrderResponseFromJSON,
  UpdateOrderResponseToJSON,
  UpdatedResponse,
  UpdatedResponseFromJSON,
  UpdatedResponseToJSON,
  UrlExpiresInSecondsResponse,
  UrlExpiresInSecondsResponseFromJSON,
  UrlExpiresInSecondsResponseToJSON,
} from '../models/index.ts';

export interface CreateLiveShipmentLabelRequest {
  id: string;
}

export interface CreateLiveShipmentShipOperationRequest {
  id: string;
  createLiveShipmentShipRequest: CreateLiveShipmentShipRequest;
}

export interface CreateOrderBulkCancelOperationRequest {
  createOrderBulkCancelRequest: CreateOrderBulkCancelRequest;
}

export interface CreateOrderBulkDeleteOperationRequest {
  createOrderBulkDeleteRequest: CreateOrderBulkDeleteRequest;
}

export interface CreateOrderBulkExportOperationRequest {
  createOrderBulkExportRequest: CreateOrderBulkExportRequest;
}

export interface CreateOrderBulkMarkCompletedRequest {
  createOrderBulkExportRequest: CreateOrderBulkExportRequest;
}

export interface CreateOrderBulkMarkDeliveredRequest {
  createOrderBulkExportRequest: CreateOrderBulkExportRequest;
}

export interface CreateOrderBulkMarkDisputedOperationRequest {
  createOrderBulkMarkDisputedRequest: CreateOrderBulkMarkDisputedRequest;
}

export interface CreateOrderBulkMarkShippedOperationRequest {
  createOrderBulkMarkShippedRequest: CreateOrderBulkMarkShippedRequest;
}

export interface CreateOrderBulkMessageOperationRequest {
  createOrderBulkMessageRequest: CreateOrderBulkMessageRequest;
}

export interface CreateOrderBulkPackingSlipRequest {
  createOrderBulkExportRequest: CreateOrderBulkExportRequest;
}

export interface CreateOrderBulkReprintLabelOperationRequest {
  createOrderBulkReprintLabelRequest: CreateOrderBulkReprintLabelRequest;
}

export interface CreateOrderCancelOperationRequest {
  id: string;
  createOrderCancelRequest?: CreateOrderCancelRequest;
}

export interface CreateOrderCancelRequestRespondOperationRequest {
  id: string;
  createOrderCancelRequestRespondRequest?: CreateOrderCancelRequestRespondRequest;
}

export interface CreateOrderCorrectTrackingOperationRequest {
  id: string;
  createOrderCorrectTrackingRequest?: CreateOrderCorrectTrackingRequest;
}

export interface CreateOrderDisputeOperationRequest {
  id: string;
  createOrderDisputeRequest: CreateOrderDisputeRequest;
}

export interface CreateOrderImportOperationRequest {
  createOrderImportRequest: CreateOrderImportRequest;
}

export interface CreateOrderLabelOperationRequest {
  id: string;
  createOrderLabelRequest: CreateOrderLabelRequest;
}

export interface CreateOrderLabelPrintOperationRequest {
  id: string;
  createOrderLabelPrintRequest?: CreateOrderLabelPrintRequest;
}

export interface CreateOrderLabelVoidRequest {
  id: string;
}

export interface CreateOrderLinkListingOperationRequest {
  id: string;
  createOrderLinkListingRequest: CreateOrderLinkListingRequest;
}

export interface CreateOrderMessageOperationRequest {
  id: string;
  createOrderMessageRequest: CreateOrderMessageRequest;
}

export interface CreateOrderOrderChatOperationRequest {
  id: string;
  createOrderOrderChatRequest: CreateOrderOrderChatRequest;
}

export interface CreateOrderPackScanOperationRequest {
  id: string;
  createOrderPackScanRequest?: CreateOrderPackScanRequest;
}

export interface CreateOrderPickupOperationRequest {
  createOrderPickupRequest: CreateOrderPickupRequest;
}

export interface CreateOrderPickupLabelOperationRequest {
  id: string;
  createOrderPickupLabelRequest?: CreateOrderPickupLabelRequest;
}

export interface CreateOrderPlatformLabelPackageRequest {
  id: string;
}

export interface CreateOrderPlatformLabelPackageQuoteRequest {
  id: string;
}

export interface CreateOrderPlatformLabelPullRequest {
  id: string;
}

export interface CreateOrderPlatformLabelPurchaseRequest {
  id: string;
}

export interface CreateOrderPlatformLabelQuoteRequest {
  id: string;
}

export interface CreateOrderPullPlatformLabelRequest {
  id: string;
}

export interface CreateOrderRateOperationRequest {
  id: string;
  createOrderRateRequest: CreateOrderRateRequest;
}

export interface CreateOrderRefundOperationRequest {
  id: string;
  createOrderRefundRequest?: CreateOrderRefundRequest;
}

export interface CreateOrderRefundByIdOperationRequest {
  id: string;
  createOrderRefundByIdRequest?: CreateOrderRefundByIdRequest;
}

export interface CreateOrderRefundResolveOperationRequest {
  id: string;
  refundId: string;
  createOrderRefundResolveRequest?: CreateOrderRefundResolveRequest;
}

export interface CreateOrderScanFormOperationRequest {
  createOrderScanFormRequest?: CreateOrderScanFormRequest;
}

export interface CreateOrderShipGroupLabelOperationRequest {
  key: string;
  createOrderShipGroupLabelRequest?: CreateOrderShipGroupLabelRequest;
}

export interface CreateOrderTrackingOperationRequest {
  id: string;
  createOrderTrackingRequest: CreateOrderTrackingRequest;
}

export interface CreateOrderWhatnotLabelOperationRequest {
  id: string;
  createOrderWhatnotLabelRequest?: CreateOrderWhatnotLabelRequest;
}

export interface CreateOrderWhatnotPackageOperationRequest {
  id: string;
  createOrderWhatnotPackageRequest: CreateOrderWhatnotPackageRequest;
}

export interface CreateOrderWhatnotPackageQuoteRequest {
  id: string;
  createOrderWhatnotPackageRequest: CreateOrderWhatnotPackageRequest;
}

export interface CreateRentalApproveRequest {
  id: string;
}

export interface CreateRentalCancelRequest {
  id: string;
}

export interface CreateRentalClaimOperationRequest {
  id: string;
  createRentalClaimRequest: CreateRentalClaimRequest;
}

export interface CreateRentalDeclineRequest {
  id: string;
}

export interface CreateRentalDeliveredRequest {
  id: string;
}

export interface CreateRentalExtensionDecideOperationRequest {
  id: string;
  extensionId: string;
  createRentalExtensionDecideRequest: CreateRentalExtensionDecideRequest;
}

export interface CreateRentalInspectOperationRequest {
  id: string;
  createRentalInspectRequest?: CreateRentalInspectRequest;
}

export interface CreateRentalLabelRequest {
  id: string;
}

export interface CreateRentalNotReturnedRequest {
  id: string;
}

export interface CreateRentalReleaseDepositRequest {
  id: string;
}

export interface CreateRentalReturnedRequest {
  id: string;
}

export interface CreateRentalShippedOperationRequest {
  id: string;
  createRentalShippedRequest?: CreateRentalShippedRequest;
}

export interface GetDeviceScaleRequest {
  agentId?: string;
  timeoutMs?: number;
}

export interface GetOrderRequest {
  id: string;
}

export interface GetOrderCancelEligibilityRequest {
  id: string;
}

export interface GetOrderCancelRequestRequest {
  id: string;
}

export interface GetOrderDeliveryPhotoRequest {
  id: string;
}

export interface GetOrderEvidenceRequest {
  id: string;
}

export interface GetOrderLabelPrintRequest {
  id: string;
  size?: GetOrderLabelPrintSizeEnum;
  flip?: GetOrderLabelPrintFlipEnum;
  parcelId?: string;
}

export interface GetOrderOrderChatRequest {
  id: string;
}

export interface GetOrderPackingSlipRequest {
  id: string;
}

export interface GetOrderPickListRequest {
  orderIds?: string;
  format?: GetOrderPickListFormatEnum;
  storefrontId?: string;
}

export interface GetOrderPlatformLabelOptionRequest {
  id: string;
}

export interface GetOrderPlatformLabelPackingSlipRequest {
  id: string;
}

export interface GetOrderPlatformLabelStateRequest {
  id: string;
}

export interface GetOrderPlatformLabelUrlRequest {
  id: string;
}

export interface GetOrderProofOfDeliveryRequest {
  id: string;
}

export interface GetOrderRefundOptionRequest {
  id: string;
}

export interface GetOrderSalesTaxRequest {
  id: string;
}

export interface GetOrderScanFormRequest {
  id: string;
}

export interface GetOrderShipGroupRequest {
  key: string;
}

export interface GetOrderShipmentRequest {
  id: string;
}

export interface GetOrderShippingProtectionRequest {
  id: string;
}

export interface GetOrderSuggestedParcelRequest {
  id: string;
}

export interface GetOrderWhatnotPackingSlipRequest {
  id: string;
}

export interface GetOrderWhatnotShipmentRequest {
  id: string;
}

export interface GetRentalRequest {
  id: string;
}

export interface GetRentalCalendarRequest {
  from: string;
  to: string;
  platformListingId?: string;
}

export interface GetRentalInventoryRequest {
  inventoryItemId: string;
}

export interface ListLiveShipmentsRequest {
  streamId?: string;
  status?: ListLiveShipmentsStatusEnum;
}

export interface ListLiveStreamVaultFulfilmentRequest {
  id: string;
}

export interface ListOrderRefundsRequest {
  id: string;
}

export interface ListOrderUnitsRequest {
  id: string;
}

export interface ListOrdersRequest {
  page?: number;
  limit?: number;
  status?: string;
  platform?: string;
  channel?: ListOrdersChannelEnum;
  details?: ListOrdersDetailsEnum;
  unlinked?: ListOrdersUnlinkedEnum;
  orderNumber?: string;
  updatedSince?: Date;
  assignee?: string;
}

export interface ListRentalHistoryRequest {
  view?: ListRentalHistoryViewEnum;
  status?: Array<string>;
  q?: string;
  from?: string;
  to?: string;
  platformListingId?: string;
  limit?: number;
  offset?: number;
}

export interface UpdateOrderOperationRequest {
  id: string;
  updateOrderRequest: UpdateOrderRequest;
}

export interface UpdateOrderAssigneeByIdRequest {
  id: string;
}

export class OrdersApi extends runtime.BaseAPI {

  /**
   * Buy ONE label for a show box, rated for all its orders packed together; every order takes its tracking and the buyer’s extra postage is refunded.
   */
  async createLiveShipmentLabelRaw(requestParameters: CreateLiveShipmentLabelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLiveShipmentShipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveShipmentLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-shipments/{id}/label`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLiveShipmentShipResponseFromJSON(jsonValue));
  }

  /**
   * Buy ONE label for a show box, rated for all its orders packed together; every order takes its tracking and the buyer’s extra postage is refunded.
   */
  async createLiveShipmentLabel(requestParameters: CreateLiveShipmentLabelRequest, initOverrides?: RequestInit): Promise<CreateLiveShipmentShipResponse> {
    const response = await this.createLiveShipmentLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ship a show box with your own label: every order is marked shipped with this tracking and the buyer’s extra postage is refunded.
   */
  async createLiveShipmentShipRaw(requestParameters: CreateLiveShipmentShipOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLiveShipmentShipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLiveShipmentShip.');
    }

    if (requestParameters.createLiveShipmentShipRequest === null || requestParameters.createLiveShipmentShipRequest === undefined) {
      throw new runtime.RequiredError('createLiveShipmentShipRequest','Required parameter requestParameters.createLiveShipmentShipRequest was null or undefined when calling createLiveShipmentShip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-shipments/{id}/ship`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLiveShipmentShipRequestToJSON(requestParameters.createLiveShipmentShipRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLiveShipmentShipResponseFromJSON(jsonValue));
  }

  /**
   * Ship a show box with your own label: every order is marked shipped with this tracking and the buyer’s extra postage is refunded.
   */
  async createLiveShipmentShip(requestParameters: CreateLiveShipmentShipOperationRequest, initOverrides?: RequestInit): Promise<CreateLiveShipmentShipResponse> {
    const response = await this.createLiveShipmentShipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check (confirm false, the default) or cancel (confirm true) up to 100 orders. Answers eligible and ineligible orders with the reason; on confirm only the eligible ones are cancelled. Crossly-marketplace orders refund the buyer and also need orders:refund.
   */
  async createOrderBulkCancelRaw(requestParameters: CreateOrderBulkCancelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderBulkCancelResponse>> {
    if (requestParameters.createOrderBulkCancelRequest === null || requestParameters.createOrderBulkCancelRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkCancelRequest','Required parameter requestParameters.createOrderBulkCancelRequest was null or undefined when calling createOrderBulkCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-cancel`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkCancelRequestToJSON(requestParameters.createOrderBulkCancelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderBulkCancelResponseFromJSON(jsonValue));
  }

  /**
   * Check (confirm false, the default) or cancel (confirm true) up to 100 orders. Answers eligible and ineligible orders with the reason; on confirm only the eligible ones are cancelled. Crossly-marketplace orders refund the buyer and also need orders:refund.
   */
  async createOrderBulkCancel(requestParameters: CreateOrderBulkCancelOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderBulkCancelResponse> {
    const response = await this.createOrderBulkCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk soft- or hard-delete orders by id.
   */
  async createOrderBulkDeleteRaw(requestParameters: CreateOrderBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderBulkDeleteResponse>> {
    if (requestParameters.createOrderBulkDeleteRequest === null || requestParameters.createOrderBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkDeleteRequest','Required parameter requestParameters.createOrderBulkDeleteRequest was null or undefined when calling createOrderBulkDelete.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-delete`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkDeleteRequestToJSON(requestParameters.createOrderBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderBulkDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Bulk soft- or hard-delete orders by id.
   */
  async createOrderBulkDelete(requestParameters: CreateOrderBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderBulkDeleteResponse> {
    const response = await this.createOrderBulkDeleteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk export selected orders as CSV.
   */
  async createOrderBulkExportRaw(requestParameters: CreateOrderBulkExportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<string>> {
    if (requestParameters.createOrderBulkExportRequest === null || requestParameters.createOrderBulkExportRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkExportRequest','Required parameter requestParameters.createOrderBulkExportRequest was null or undefined when calling createOrderBulkExport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-export`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkExportRequestToJSON(requestParameters.createOrderBulkExportRequest),
    }, initOverrides);

    return new runtime.TextApiResponse(response) as any;
  }

  /**
   * Bulk export selected orders as CSV.
   */
  async createOrderBulkExport(requestParameters: CreateOrderBulkExportOperationRequest, initOverrides?: RequestInit): Promise<string> {
    const response = await this.createOrderBulkExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark orders completed. Per-order results; closed or unshipped orders (other than local pickup) are skipped with the reason.
   */
  async createOrderBulkMarkCompletedRaw(requestParameters: CreateOrderBulkMarkCompletedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderBulkMarkCompletedResponse>> {
    if (requestParameters.createOrderBulkExportRequest === null || requestParameters.createOrderBulkExportRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkExportRequest','Required parameter requestParameters.createOrderBulkExportRequest was null or undefined when calling createOrderBulkMarkCompleted.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-mark-completed`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkExportRequestToJSON(requestParameters.createOrderBulkExportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderBulkMarkCompletedResponseFromJSON(jsonValue));
  }

  /**
   * Mark orders completed. Per-order results; closed or unshipped orders (other than local pickup) are skipped with the reason.
   */
  async createOrderBulkMarkCompleted(requestParameters: CreateOrderBulkMarkCompletedRequest, initOverrides?: RequestInit): Promise<CreateOrderBulkMarkCompletedResponse> {
    const response = await this.createOrderBulkMarkCompletedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark shipped orders delivered (fires order.delivered once each). Per-order results; closed or unshipped orders are skipped with the reason.
   */
  async createOrderBulkMarkDeliveredRaw(requestParameters: CreateOrderBulkMarkDeliveredRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderBulkMarkCompletedResponse>> {
    if (requestParameters.createOrderBulkExportRequest === null || requestParameters.createOrderBulkExportRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkExportRequest','Required parameter requestParameters.createOrderBulkExportRequest was null or undefined when calling createOrderBulkMarkDelivered.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-mark-delivered`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkExportRequestToJSON(requestParameters.createOrderBulkExportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderBulkMarkCompletedResponseFromJSON(jsonValue));
  }

  /**
   * Mark shipped orders delivered (fires order.delivered once each). Per-order results; closed or unshipped orders are skipped with the reason.
   */
  async createOrderBulkMarkDelivered(requestParameters: CreateOrderBulkMarkDeliveredRequest, initOverrides?: RequestInit): Promise<CreateOrderBulkMarkCompletedResponse> {
    const response = await this.createOrderBulkMarkDeliveredRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk mark orders as disputed with a shared reason.
   */
  async createOrderBulkMarkDisputedRaw(requestParameters: CreateOrderBulkMarkDisputedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdatedResponse>> {
    if (requestParameters.createOrderBulkMarkDisputedRequest === null || requestParameters.createOrderBulkMarkDisputedRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkMarkDisputedRequest','Required parameter requestParameters.createOrderBulkMarkDisputedRequest was null or undefined when calling createOrderBulkMarkDisputed.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-mark-disputed`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkMarkDisputedRequestToJSON(requestParameters.createOrderBulkMarkDisputedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdatedResponseFromJSON(jsonValue));
  }

  /**
   * Bulk mark orders as disputed with a shared reason.
   */
  async createOrderBulkMarkDisputed(requestParameters: CreateOrderBulkMarkDisputedOperationRequest, initOverrides?: RequestInit): Promise<UpdatedResponse> {
    const response = await this.createOrderBulkMarkDisputedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk flip status=shipped, clear the reserved-stock marker, and notify each platform.
   */
  async createOrderBulkMarkShippedRaw(requestParameters: CreateOrderBulkMarkShippedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderBulkMarkShippedResponse>> {
    if (requestParameters.createOrderBulkMarkShippedRequest === null || requestParameters.createOrderBulkMarkShippedRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkMarkShippedRequest','Required parameter requestParameters.createOrderBulkMarkShippedRequest was null or undefined when calling createOrderBulkMarkShipped.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-mark-shipped`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkMarkShippedRequestToJSON(requestParameters.createOrderBulkMarkShippedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderBulkMarkShippedResponseFromJSON(jsonValue));
  }

  /**
   * Bulk flip status=shipped, clear the reserved-stock marker, and notify each platform.
   */
  async createOrderBulkMarkShipped(requestParameters: CreateOrderBulkMarkShippedOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderBulkMarkShippedResponse> {
    const response = await this.createOrderBulkMarkShippedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Message the buyers of up to 100 orders: one body or saved reply (templateId), {buyer} {item} {price} {tracking} filled per order, sent on each order\'s channel or its existing conversation. Per-order results.
   */
  async createOrderBulkMessageRaw(requestParameters: CreateOrderBulkMessageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderBulkMessageResponse>> {
    if (requestParameters.createOrderBulkMessageRequest === null || requestParameters.createOrderBulkMessageRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkMessageRequest','Required parameter requestParameters.createOrderBulkMessageRequest was null or undefined when calling createOrderBulkMessage.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-message`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkMessageRequestToJSON(requestParameters.createOrderBulkMessageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderBulkMessageResponseFromJSON(jsonValue));
  }

  /**
   * Message the buyers of up to 100 orders: one body or saved reply (templateId), {buyer} {item} {price} {tracking} filled per order, sent on each order\'s channel or its existing conversation. Per-order results.
   */
  async createOrderBulkMessage(requestParameters: CreateOrderBulkMessageOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderBulkMessageResponse> {
    const response = await this.createOrderBulkMessageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk packing slips PDF.
   */
  async createOrderBulkPackingSlipRaw(requestParameters: CreateOrderBulkPackingSlipRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<Blob>> {
    if (requestParameters.createOrderBulkExportRequest === null || requestParameters.createOrderBulkExportRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkExportRequest','Required parameter requestParameters.createOrderBulkExportRequest was null or undefined when calling createOrderBulkPackingSlip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-packing-slips`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkExportRequestToJSON(requestParameters.createOrderBulkExportRequest),
    }, initOverrides);

    return new runtime.BlobApiResponse(response);
  }

  /**
   * Bulk packing slips PDF.
   */
  async createOrderBulkPackingSlip(requestParameters: CreateOrderBulkPackingSlipRequest, initOverrides?: RequestInit): Promise<Blob> {
    const response = await this.createOrderBulkPackingSlipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One PDF of the selected orders\' existing shipping labels in one paper size (4x6, letter, a4, native). Buys nothing.
   */
  async createOrderBulkReprintLabelRaw(requestParameters: CreateOrderBulkReprintLabelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<Blob>> {
    if (requestParameters.createOrderBulkReprintLabelRequest === null || requestParameters.createOrderBulkReprintLabelRequest === undefined) {
      throw new runtime.RequiredError('createOrderBulkReprintLabelRequest','Required parameter requestParameters.createOrderBulkReprintLabelRequest was null or undefined when calling createOrderBulkReprintLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/bulk-reprint-labels`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderBulkReprintLabelRequestToJSON(requestParameters.createOrderBulkReprintLabelRequest),
    }, initOverrides);

    return new runtime.BlobApiResponse(response);
  }

  /**
   * One PDF of the selected orders\' existing shipping labels in one paper size (4x6, letter, a4, native). Buys nothing.
   */
  async createOrderBulkReprintLabel(requestParameters: CreateOrderBulkReprintLabelOperationRequest, initOverrides?: RequestInit): Promise<Blob> {
    const response = await this.createOrderBulkReprintLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel an order before it ships. Crossly-marketplace orders refund the buyer (also needs orders:refund) and restock; crossposted orders go to the marketplace, or fail not_supported_on_platform (recordOnly: true records a cancel made on the marketplace). Fires order.cancelled.
   */
  async createOrderCancelRaw(requestParameters: CreateOrderCancelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderCancelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderCancelRequestToJSON(requestParameters.createOrderCancelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderCancelResponseFromJSON(jsonValue));
  }

  /**
   * Cancel an order before it ships. Crossly-marketplace orders refund the buyer (also needs orders:refund) and restock; crossposted orders go to the marketplace, or fail not_supported_on_platform (recordOnly: true records a cancel made on the marketplace). Fires order.cancelled.
   */
  async createOrderCancel(requestParameters: CreateOrderCancelOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderCancelResponse> {
    const response = await this.createOrderCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Approve or decline the buyer\'s cancel request. Approve cancels the order on the marketplace (Crossly-marketplace orders refund the buyer: also needs orders:refund) and restocks; decline is recorded and nextStep says to decline it on the marketplace, which Crossly cannot do there yet.
   */
  async createOrderCancelRequestRespondRaw(requestParameters: CreateOrderCancelRequestRespondOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderCancelRequestRespondResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderCancelRequestRespond.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/cancel-request/respond`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderCancelRequestRespondRequestToJSON(requestParameters.createOrderCancelRequestRespondRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderCancelRequestRespondResponseFromJSON(jsonValue));
  }

  /**
   * Approve or decline the buyer\'s cancel request. Approve cancels the order on the marketplace (Crossly-marketplace orders refund the buyer: also needs orders:refund) and restocks; decline is recorded and nextStep says to decline it on the marketplace, which Crossly cannot do there yet.
   */
  async createOrderCancelRequestRespond(requestParameters: CreateOrderCancelRequestRespondOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderCancelRequestRespondResponse> {
    const response = await this.createOrderCancelRequestRespondRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replaces the order\'s tracking number with `trackingNumber`, on Crossly and on the marketplace, where the platform can change tracking it already has (its trackingCorrection capability): `correction` is replace (overwritten), remove_then_submit (the old number removed, then the new one sent) or submit (the platform held none). Refused with validation_error where the platform cannot change it (update it there), when the order has no tracking, its tracking came with a label (void the label instead), or it is closed or delivered; conflict while the previous tracking update is still in flight.
   * Correct a wrong tracking number the marketplace already holds.
   */
  async createOrderCorrectTrackingRaw(requestParameters: CreateOrderCorrectTrackingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderCorrectTrackingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderCorrectTracking.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/correct-tracking`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderCorrectTrackingRequestToJSON(requestParameters.createOrderCorrectTrackingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderCorrectTrackingResponseFromJSON(jsonValue));
  }

  /**
   * Replaces the order\'s tracking number with `trackingNumber`, on Crossly and on the marketplace, where the platform can change tracking it already has (its trackingCorrection capability): `correction` is replace (overwritten), remove_then_submit (the old number removed, then the new one sent) or submit (the platform held none). Refused with validation_error where the platform cannot change it (update it there), when the order has no tracking, its tracking came with a label (void the label instead), or it is closed or delivered; conflict while the previous tracking update is still in flight.
   * Correct a wrong tracking number the marketplace already holds.
   */
  async createOrderCorrectTracking(requestParameters: CreateOrderCorrectTrackingOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderCorrectTrackingResponse> {
    const response = await this.createOrderCorrectTrackingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Flag an order as disputed.
   */
  async createOrderDisputeRaw(requestParameters: CreateOrderDisputeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderDisputeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderDispute.');
    }

    if (requestParameters.createOrderDisputeRequest === null || requestParameters.createOrderDisputeRequest === undefined) {
      throw new runtime.RequiredError('createOrderDisputeRequest','Required parameter requestParameters.createOrderDisputeRequest was null or undefined when calling createOrderDispute.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/dispute`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderDisputeRequestToJSON(requestParameters.createOrderDisputeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderDisputeResponseFromJSON(jsonValue));
  }

  /**
   * Flag an order as disputed.
   */
  async createOrderDispute(requestParameters: CreateOrderDisputeOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderDisputeResponse> {
    const response = await this.createOrderDisputeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Manually (re-)pull one or more connected platforms\' order history for a day-window.
   */
  async createOrderImportRaw(requestParameters: CreateOrderImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderImportResponse>> {
    if (requestParameters.createOrderImportRequest === null || requestParameters.createOrderImportRequest === undefined) {
      throw new runtime.RequiredError('createOrderImportRequest','Required parameter requestParameters.createOrderImportRequest was null or undefined when calling createOrderImport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderImportRequestToJSON(requestParameters.createOrderImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderImportResponseFromJSON(jsonValue));
  }

  /**
   * Manually (re-)pull one or more connected platforms\' order history for a day-window.
   */
  async createOrderImport(requestParameters: CreateOrderImportOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderImportResponse> {
    const response = await this.createOrderImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Purchase a Crossly Shipping label. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.
   */
  async createOrderLabelRaw(requestParameters: CreateOrderLabelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderLabelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderLabel.');
    }

    if (requestParameters.createOrderLabelRequest === null || requestParameters.createOrderLabelRequest === undefined) {
      throw new runtime.RequiredError('createOrderLabelRequest','Required parameter requestParameters.createOrderLabelRequest was null or undefined when calling createOrderLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/label`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderLabelRequestToJSON(requestParameters.createOrderLabelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderLabelResponseFromJSON(jsonValue));
  }

  /**
   * Purchase a Crossly Shipping label. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.
   */
  async createOrderLabel(requestParameters: CreateOrderLabelOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderLabelResponse> {
    const response = await this.createOrderLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send the label to your print agent: mode agent (jobId), pdf (url, reason no_agent | offline | not_capable) or skipped (already_printed; pass reprint true to print again).
   */
  async createOrderLabelPrintRaw(requestParameters: CreateOrderLabelPrintOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderLabelPrintResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderLabelPrint.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/label/print`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderLabelPrintRequestToJSON(requestParameters.createOrderLabelPrintRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderLabelPrintResponseFromJSON(jsonValue));
  }

  /**
   * Send the label to your print agent: mode agent (jobId), pdf (url, reason no_agent | offline | not_capable) or skipped (already_printed; pass reprint true to print again).
   */
  async createOrderLabelPrint(requestParameters: CreateOrderLabelPrintOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderLabelPrintResponse> {
    const response = await this.createOrderLabelPrintRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Voids the order\'s unused label, owes the wallet charge back in full (markup included) and sets the order back to needs_fulfillment. The refund is held as pending (`refundPendingCents`; `refundedCents` stays 0) and is credited to the shipping wallet when Crossly releases held credits. Only while the carrier has not scanned the parcel and within 30 days of purchase. `tracking.outcome` says what happens to tracking already sent to the marketplace: not_submitted, removal_queued, replace_on_next_label, or update_manually (with `platformOrderUrl`). Repeating the call returns the same result with `alreadyVoided: true` and refunds nothing again.
   * Void a Crossly Shipping label and refund it to the shipping wallet.
   */
  async createOrderLabelVoidRaw(requestParameters: CreateOrderLabelVoidRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderLabelVoidResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderLabelVoid.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/label/void`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderLabelVoidResponseFromJSON(jsonValue));
  }

  /**
   * Voids the order\'s unused label, owes the wallet charge back in full (markup included) and sets the order back to needs_fulfillment. The refund is held as pending (`refundPendingCents`; `refundedCents` stays 0) and is credited to the shipping wallet when Crossly releases held credits. Only while the carrier has not scanned the parcel and within 30 days of purchase. `tracking.outcome` says what happens to tracking already sent to the marketplace: not_submitted, removal_queued, replace_on_next_label, or update_manually (with `platformOrderUrl`). Repeating the call returns the same result with `alreadyVoided: true` and refunds nothing again.
   * Void a Crossly Shipping label and refund it to the shipping wallet.
   */
  async createOrderLabelVoid(requestParameters: CreateOrderLabelVoidRequest, initOverrides?: RequestInit): Promise<CreateOrderLabelVoidResponse> {
    const response = await this.createOrderLabelVoidRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * For an order whose listing is an auto-created external-sale stub. Body: { listingId, platformListingId? }. Moves the sale onto the listing\'s row on the order\'s platform (or moves the stub\'s row under the listing when it has none), decrements its stock like a detected sale, archives the stub, and delists the item from every other marketplace once no unit is left. 409 when the order is already linked.
   * Link an unmatched sale to one of your listings (marks it sold, delists it elsewhere).
   */
  async createOrderLinkListingRaw(requestParameters: CreateOrderLinkListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderLinkListingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderLinkListing.');
    }

    if (requestParameters.createOrderLinkListingRequest === null || requestParameters.createOrderLinkListingRequest === undefined) {
      throw new runtime.RequiredError('createOrderLinkListingRequest','Required parameter requestParameters.createOrderLinkListingRequest was null or undefined when calling createOrderLinkListing.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/link-listing`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderLinkListingRequestToJSON(requestParameters.createOrderLinkListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderLinkListingResponseFromJSON(jsonValue));
  }

  /**
   * For an order whose listing is an auto-created external-sale stub. Body: { listingId, platformListingId? }. Moves the sale onto the listing\'s row on the order\'s platform (or moves the stub\'s row under the listing when it has none), decrements its stock like a detected sale, archives the stub, and delists the item from every other marketplace once no unit is left. 409 when the order is already linked.
   * Link an unmatched sale to one of your listings (marks it sold, delists it elsewhere).
   */
  async createOrderLinkListing(requestParameters: CreateOrderLinkListingOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderLinkListingResponse> {
    const response = await this.createOrderLinkListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Message the order\'s buyer on the marketplace.
   */
  async createOrderMessageRaw(requestParameters: CreateOrderMessageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderMessageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderMessage.');
    }

    if (requestParameters.createOrderMessageRequest === null || requestParameters.createOrderMessageRequest === undefined) {
      throw new runtime.RequiredError('createOrderMessageRequest','Required parameter requestParameters.createOrderMessageRequest was null or undefined when calling createOrderMessage.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/message`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderMessageRequestToJSON(requestParameters.createOrderMessageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderMessageResponseFromJSON(jsonValue));
  }

  /**
   * Message the order\'s buyer on the marketplace.
   */
  async createOrderMessage(requestParameters: CreateOrderMessageOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderMessageResponse> {
    const response = await this.createOrderMessageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a message to the order\'s buyer chat on the marketplace. Mirrored into the Crossly inbox.
   */
  async createOrderOrderChatRaw(requestParameters: CreateOrderOrderChatOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderOrderChat.');
    }

    if (requestParameters.createOrderOrderChatRequest === null || requestParameters.createOrderOrderChatRequest === undefined) {
      throw new runtime.RequiredError('createOrderOrderChatRequest','Required parameter requestParameters.createOrderOrderChatRequest was null or undefined when calling createOrderOrderChat.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/order-chat`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderOrderChatRequestToJSON(requestParameters.createOrderOrderChatRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Send a message to the order\'s buyer chat on the marketplace. Mirrored into the Crossly inbox.
   */
  async createOrderOrderChat(requestParameters: CreateOrderOrderChatOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createOrderOrderChatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check a scanned item against the order being packed (a SKU, custom label, item id, unit serial or passport code; a matching unit is attached to the order): ok true with matchedBy (sku | custom_label | item_id | serial | passport), expectedQuantity and, for a unit, unit { unitId, serial, passportCode, unitsPacked }; or ok false, a blocking refusal, with reason (wrong_item | no_item | unit_unavailable | order_complete) and the expected item.
   */
  async createOrderPackScanRaw(requestParameters: CreateOrderPackScanOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderPackScanResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderPackScan.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/pack-scan`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderPackScanRequestToJSON(requestParameters.createOrderPackScanRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderPackScanResponseFromJSON(jsonValue));
  }

  /**
   * Check a scanned item against the order being packed (a SKU, custom label, item id, unit serial or passport code; a matching unit is attached to the order): ok true with matchedBy (sku | custom_label | item_id | serial | passport), expectedQuantity and, for a unit, unit { unitId, serial, passportCode, unitsPacked }; or ok false, a blocking refusal, with reason (wrong_item | no_item | unit_unavailable | order_complete) and the expected item.
   */
  async createOrderPackScan(requestParameters: CreateOrderPackScanOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderPackScanResponse> {
    const response = await this.createOrderPackScanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Book a carrier pickup for labelled orders (one carrier per pickup; window at least an hour, up to 14 days ahead).
   */
  async createOrderPickupRaw(requestParameters: CreateOrderPickupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderPickupResponse>> {
    if (requestParameters.createOrderPickupRequest === null || requestParameters.createOrderPickupRequest === undefined) {
      throw new runtime.RequiredError('createOrderPickupRequest','Required parameter requestParameters.createOrderPickupRequest was null or undefined when calling createOrderPickup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/pickups`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderPickupRequestToJSON(requestParameters.createOrderPickupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderPickupResponseFromJSON(jsonValue));
  }

  /**
   * Book a carrier pickup for labelled orders (one carrier per pickup; window at least an hour, up to 14 days ahead).
   */
  async createOrderPickup(requestParameters: CreateOrderPickupOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderPickupResponse> {
    const response = await this.createOrderPickupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy the carrier label for a Crossly order the buyer collects from a pickup point (debits your shipping wallet). 402 when the wallet is short. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.
   */
  async createOrderPickupLabelRaw(requestParameters: CreateOrderPickupLabelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderPickupLabelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderPickupLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/pickup-label`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderPickupLabelRequestToJSON(requestParameters.createOrderPickupLabelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderPickupLabelResponseFromJSON(jsonValue));
  }

  /**
   * Buy the carrier label for a Crossly order the buyer collects from a pickup point (debits your shipping wallet). 402 when the wallet is short. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.
   */
  async createOrderPickupLabel(requestParameters: CreateOrderPickupLabelOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderPickupLabelResponse> {
    const response = await this.createOrderPickupLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the package (weight oz, box inches) the marketplace prices the label from.
   */
  async createOrderPlatformLabelPackageRaw(requestParameters: CreateOrderPlatformLabelPackageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderWhatnotShipmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderPlatformLabelPackage.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/package`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderWhatnotShipmentResponseFromJSON(jsonValue));
  }

  /**
   * Save the package (weight oz, box inches) the marketplace prices the label from.
   */
  async createOrderPlatformLabelPackage(requestParameters: CreateOrderPlatformLabelPackageRequest, initOverrides?: RequestInit): Promise<GetOrderWhatnotShipmentResponse> {
    const response = await this.createOrderPlatformLabelPackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Quote what a change to the marketplace shipment\'s package costs (cents).
   */
  async createOrderPlatformLabelPackageQuoteRaw(requestParameters: CreateOrderPlatformLabelPackageQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderWhatnotPackageQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderPlatformLabelPackageQuote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/package/quote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderWhatnotPackageQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Quote what a change to the marketplace shipment\'s package costs (cents).
   */
  async createOrderPlatformLabelPackageQuote(requestParameters: CreateOrderPlatformLabelPackageQuoteRequest, initOverrides?: RequestInit): Promise<CreateOrderWhatnotPackageQuoteResponse> {
    const response = await this.createOrderPlatformLabelPackageQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pull the marketplace\'s prepaid label into Crossly (every platform with a label descriptor).
   */
  async createOrderPlatformLabelPullRaw(requestParameters: CreateOrderPlatformLabelPullRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderPlatformLabelPullResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderPlatformLabelPull.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/pull`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderPlatformLabelPullResponseFromJSON(jsonValue));
  }

  /**
   * Pull the marketplace\'s prepaid label into Crossly (every platform with a label descriptor).
   */
  async createOrderPlatformLabelPull(requestParameters: CreateOrderPlatformLabelPullRequest, initOverrides?: RequestInit): Promise<CreateOrderPlatformLabelPullResponse> {
    const response = await this.createOrderPlatformLabelPullRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy a replacement / extra marketplace label, or have the marketplace generate it, and record it.
   */
  async createOrderPlatformLabelPurchaseRaw(requestParameters: CreateOrderPlatformLabelPurchaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderPlatformLabelPurchaseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderPlatformLabelPurchase.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/purchase`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderPlatformLabelPurchaseResponseFromJSON(jsonValue));
  }

  /**
   * Buy a replacement / extra marketplace label, or have the marketplace generate it, and record it.
   */
  async createOrderPlatformLabelPurchase(requestParameters: CreateOrderPlatformLabelPurchaseRequest, initOverrides?: RequestInit): Promise<CreateOrderPlatformLabelPurchaseResponse> {
    const response = await this.createOrderPlatformLabelPurchaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Quote what buying a marketplace label costs, before you are charged.
   */
  async createOrderPlatformLabelQuoteRaw(requestParameters: CreateOrderPlatformLabelQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderPlatformLabelQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderPlatformLabelQuote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/quote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderPlatformLabelQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Quote what buying a marketplace label costs, before you are charged.
   */
  async createOrderPlatformLabelQuote(requestParameters: CreateOrderPlatformLabelQuoteRequest, initOverrides?: RequestInit): Promise<CreateOrderPlatformLabelQuoteResponse> {
    const response = await this.createOrderPlatformLabelQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pull a pre-paid label from cookie platforms (Poshmark/Mercari).
   */
  async createOrderPullPlatformLabelRaw(requestParameters: CreateOrderPullPlatformLabelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderPullPlatformLabelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderPullPlatformLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/pull-platform-label`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderPullPlatformLabelResponseFromJSON(jsonValue));
  }

  /**
   * Pull a pre-paid label from cookie platforms (Poshmark/Mercari).
   */
  async createOrderPullPlatformLabel(requestParameters: CreateOrderPullPlatformLabelRequest, initOverrides?: RequestInit): Promise<CreateOrderPullPlatformLabelResponse> {
    const response = await this.createOrderPullPlatformLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Optional add-ons, priced into every quoted rate and carried by the label bought from one: `insurance` ({ amountCents }, null = none), `signature` (none | standard | adult) and, for a label that crosses a border, `customs` ({ contentsType, items[{ description, quantity, valueCents, hsCode?, originCountry, weightOz? }], eelPfc? }). Omitted fields follow the store’s rules; GET /v1/orders/{id}/shipping-protection returns the starting values.
   * Crossly Shipping rate quote for an order.
   */
  async createOrderRateRaw(requestParameters: CreateOrderRateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderRateResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderRate.');
    }

    if (requestParameters.createOrderRateRequest === null || requestParameters.createOrderRateRequest === undefined) {
      throw new runtime.RequiredError('createOrderRateRequest','Required parameter requestParameters.createOrderRateRequest was null or undefined when calling createOrderRate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/rates`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderRateRequestToJSON(requestParameters.createOrderRateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderRateResponseFromJSON(jsonValue));
  }

  /**
   * Optional add-ons, priced into every quoted rate and carried by the label bought from one: `insurance` ({ amountCents }, null = none), `signature` (none | standard | adult) and, for a label that crosses a border, `customs` ({ contentsType, items[{ description, quantity, valueCents, hsCode?, originCountry, weightOz? }], eelPfc? }). Omitted fields follow the store’s rules; GET /v1/orders/{id}/shipping-protection returns the starting values.
   * Crossly Shipping rate quote for an order.
   */
  async createOrderRate(requestParameters: CreateOrderRateOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderRateResponse> {
    const response = await this.createOrderRateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * DEPRECATED: use POST /v1/orders/{id}/refunds. Full or partial refund (amount in dollars). Same idempotency and cap as /refunds: the same request twice refunds once (Idempotency-Key, else the body), never past what the buyer paid.
   */
  async createOrderRefundRaw(requestParameters: CreateOrderRefundOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderRefundResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderRefund.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/refund`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderRefundRequestToJSON(requestParameters.createOrderRefundRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderRefundResponseFromJSON(jsonValue));
  }

  /**
   * DEPRECATED: use POST /v1/orders/{id}/refunds. Full or partial refund (amount in dollars). Same idempotency and cap as /refunds: the same request twice refunds once (Idempotency-Key, else the body), never past what the buyer paid.
   */
  async createOrderRefund(requestParameters: CreateOrderRefundOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderRefundResponse> {
    const response = await this.createOrderRefundRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Refund an order, in full or in part. `amount` is dollars; omit it for everything left (or the line items\' value). Crossly-marketplace orders refund the buyer\'s card; crossposted orders refund through the marketplace, or fail not_supported_on_platform. Never refunds past the order (refund_exceeds_remaining). The same request twice refunds once: send an Idempotency-Key (without one, the body is the key). A partial refund keeps the order\'s status. What the platform takes (full/partial, its own reason keys, a comment) is GET /v1/orders/{id}/refund-options; a request outside it fails partial_refund_unsupported, invalid_refund_reason or refund_exceeds_item_amount. Fires order.refunded.
   */
  async createOrderRefundByIdRaw(requestParameters: CreateOrderRefundByIdOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderRefundByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderRefundById.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/refunds`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderRefundByIdRequestToJSON(requestParameters.createOrderRefundByIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderRefundByIdResponseFromJSON(jsonValue));
  }

  /**
   * Refund an order, in full or in part. `amount` is dollars; omit it for everything left (or the line items\' value). Crossly-marketplace orders refund the buyer\'s card; crossposted orders refund through the marketplace, or fail not_supported_on_platform. Never refunds past the order (refund_exceeds_remaining). The same request twice refunds once: send an Idempotency-Key (without one, the body is the key). A partial refund keeps the order\'s status. What the platform takes (full/partial, its own reason keys, a comment) is GET /v1/orders/{id}/refund-options; a request outside it fails partial_refund_unsupported, invalid_refund_reason or refund_exceeds_item_amount. Fires order.refunded.
   */
  async createOrderRefundById(requestParameters: CreateOrderRefundByIdOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderRefundByIdResponse> {
    const response = await this.createOrderRefundByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Settle an `unverified` refund (one Crossly could not confirm with the marketplace after its request was interrupted) once you have checked the marketplace: succeeded (with the amount actually refunded, dollars) or failed (nothing moved; the same Idempotency-Key can then try again). Crossly-marketplace refunds are confirmed by support instead.
   */
  async createOrderRefundResolveRaw(requestParameters: CreateOrderRefundResolveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrderRefundsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderRefundResolve.');
    }

    if (requestParameters.refundId === null || requestParameters.refundId === undefined) {
      throw new runtime.RequiredError('refundId','Required parameter requestParameters.refundId was null or undefined when calling createOrderRefundResolve.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/refunds/{refundId}/resolve`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"refundId"}}`, encodeURIComponent(String(requestParameters.refundId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderRefundResolveRequestToJSON(requestParameters.createOrderRefundResolveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrderRefundsItemFromJSON(jsonValue));
  }

  /**
   * Settle an `unverified` refund (one Crossly could not confirm with the marketplace after its request was interrupted) once you have checked the marketplace: succeeded (with the amount actually refunded, dollars) or failed (nothing moved; the same Idempotency-Key can then try again). Crossly-marketplace refunds are confirmed by support instead.
   */
  async createOrderRefundResolve(requestParameters: CreateOrderRefundResolveOperationRequest, initOverrides?: RequestInit): Promise<ListOrderRefundsItem> {
    const response = await this.createOrderRefundResolveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create SCAN forms (one per carrier account and ship-from address) for labels the carrier has not scanned yet.
   */
  async createOrderScanFormRaw(requestParameters: CreateOrderScanFormOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderScanFormResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/scan-forms`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderScanFormRequestToJSON(requestParameters.createOrderScanFormRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderScanFormResponseFromJSON(jsonValue));
  }

  /**
   * Create SCAN forms (one per carrier account and ship-from address) for labels the carrier has not scanned yet.
   */
  async createOrderScanForm(requestParameters: CreateOrderScanFormOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateOrderScanFormResponse> {
    const response = await this.createOrderScanFormRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy ONE label for a ship-together group (rateId from POST /v1/orders/{leadOrderId}/rates) and put its tracking on every member, telling each member\'s marketplace. refundShipping refunds Crossly buyers the shipping the combined label did not use (needs orders:refund).
   */
  async createOrderShipGroupLabelRaw(requestParameters: CreateOrderShipGroupLabelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderShipGroupLabelResponse>> {
    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling createOrderShipGroupLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/ship-groups/{key}/label`.replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderShipGroupLabelRequestToJSON(requestParameters.createOrderShipGroupLabelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderShipGroupLabelResponseFromJSON(jsonValue));
  }

  /**
   * Buy ONE label for a ship-together group (rateId from POST /v1/orders/{leadOrderId}/rates) and put its tracking on every member, telling each member\'s marketplace. refundShipping refunds Crossly buyers the shipping the combined label did not use (needs orders:refund).
   */
  async createOrderShipGroupLabel(requestParameters: CreateOrderShipGroupLabelOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderShipGroupLabelResponse> {
    const response = await this.createOrderShipGroupLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Submit tracking number + carrier and notify the platform.
   */
  async createOrderTrackingRaw(requestParameters: CreateOrderTrackingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderTrackingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderTracking.');
    }

    if (requestParameters.createOrderTrackingRequest === null || requestParameters.createOrderTrackingRequest === undefined) {
      throw new runtime.RequiredError('createOrderTrackingRequest','Required parameter requestParameters.createOrderTrackingRequest was null or undefined when calling createOrderTracking.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/tracking`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderTrackingRequestToJSON(requestParameters.createOrderTrackingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderTrackingResponseFromJSON(jsonValue));
  }

  /**
   * Submit tracking number + carrier and notify the platform.
   */
  async createOrderTracking(requestParameters: CreateOrderTrackingOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderTrackingResponse> {
    const response = await this.createOrderTrackingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Generate the Whatnot shipping label and record it on the order.
   */
  async createOrderWhatnotLabelRaw(requestParameters: CreateOrderWhatnotLabelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderWhatnotLabelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderWhatnotLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/whatnot/label`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderWhatnotLabelRequestToJSON(requestParameters.createOrderWhatnotLabelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderWhatnotLabelResponseFromJSON(jsonValue));
  }

  /**
   * Generate the Whatnot shipping label and record it on the order.
   */
  async createOrderWhatnotLabel(requestParameters: CreateOrderWhatnotLabelOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderWhatnotLabelResponse> {
    const response = await this.createOrderWhatnotLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save a Whatnot shipment package (weight oz, box inches).
   */
  async createOrderWhatnotPackageRaw(requestParameters: CreateOrderWhatnotPackageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderWhatnotShipmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderWhatnotPackage.');
    }

    if (requestParameters.createOrderWhatnotPackageRequest === null || requestParameters.createOrderWhatnotPackageRequest === undefined) {
      throw new runtime.RequiredError('createOrderWhatnotPackageRequest','Required parameter requestParameters.createOrderWhatnotPackageRequest was null or undefined when calling createOrderWhatnotPackage.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/whatnot/package`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderWhatnotPackageRequestToJSON(requestParameters.createOrderWhatnotPackageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderWhatnotShipmentResponseFromJSON(jsonValue));
  }

  /**
   * Save a Whatnot shipment package (weight oz, box inches).
   */
  async createOrderWhatnotPackage(requestParameters: CreateOrderWhatnotPackageOperationRequest, initOverrides?: RequestInit): Promise<GetOrderWhatnotShipmentResponse> {
    const response = await this.createOrderWhatnotPackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Quote what a Whatnot package change costs (cents).
   */
  async createOrderWhatnotPackageQuoteRaw(requestParameters: CreateOrderWhatnotPackageQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderWhatnotPackageQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderWhatnotPackageQuote.');
    }

    if (requestParameters.createOrderWhatnotPackageRequest === null || requestParameters.createOrderWhatnotPackageRequest === undefined) {
      throw new runtime.RequiredError('createOrderWhatnotPackageRequest','Required parameter requestParameters.createOrderWhatnotPackageRequest was null or undefined when calling createOrderWhatnotPackageQuote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/whatnot/package/quote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderWhatnotPackageRequestToJSON(requestParameters.createOrderWhatnotPackageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderWhatnotPackageQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Quote what a Whatnot package change costs (cents).
   */
  async createOrderWhatnotPackageQuote(requestParameters: CreateOrderWhatnotPackageQuoteRequest, initOverrides?: RequestInit): Promise<CreateOrderWhatnotPackageQuoteResponse> {
    const response = await this.createOrderWhatnotPackageQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Approve a requested rental (offers with requireApproval): the renter’s held card is charged.
   */
  async createRentalApproveRaw(requestParameters: CreateRentalApproveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalApprove.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/approve`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Approve a requested rental (offers with requireApproval): the renter’s held card is charged.
   */
  async createRentalApprove(requestParameters: CreateRentalApproveRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalApproveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a booked rental that has not shipped: the renter is refunded in full.
   */
  async createRentalCancelRaw(requestParameters: CreateRentalCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a booked rental that has not shipped: the renter is refunded in full.
   */
  async createRentalCancel(requestParameters: CreateRentalCancelRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Claim part or all of the deposit (cents, a note, photo URLs): within 3 days of the return, or 14 days after the end if it never came back.
   */
  async createRentalClaimRaw(requestParameters: CreateRentalClaimOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalClaim.');
    }

    if (requestParameters.createRentalClaimRequest === null || requestParameters.createRentalClaimRequest === undefined) {
      throw new runtime.RequiredError('createRentalClaimRequest','Required parameter requestParameters.createRentalClaimRequest was null or undefined when calling createRentalClaim.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/claim`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRentalClaimRequestToJSON(requestParameters.createRentalClaimRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Claim part or all of the deposit (cents, a note, photo URLs): within 3 days of the return, or 14 days after the end if it never came back.
   */
  async createRentalClaim(requestParameters: CreateRentalClaimOperationRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalClaimRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline a requested rental: the hold on the renter’s card is released.
   */
  async createRentalDeclineRaw(requestParameters: CreateRentalDeclineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalDecline.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/decline`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Decline a requested rental: the hold on the renter’s card is released.
   */
  async createRentalDecline(requestParameters: CreateRentalDeclineRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark a rental delivered to the renter.
   */
  async createRentalDeliveredRaw(requestParameters: CreateRentalDeliveredRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalDelivered.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/delivered`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Mark a rental delivered to the renter.
   */
  async createRentalDelivered(requestParameters: CreateRentalDeliveredRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalDeliveredRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Approve or decline a renter’s request for more days.
   */
  async createRentalExtensionDecideRaw(requestParameters: CreateRentalExtensionDecideOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRentalExtensionDecideResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalExtensionDecide.');
    }

    if (requestParameters.extensionId === null || requestParameters.extensionId === undefined) {
      throw new runtime.RequiredError('extensionId','Required parameter requestParameters.extensionId was null or undefined when calling createRentalExtensionDecide.');
    }

    if (requestParameters.createRentalExtensionDecideRequest === null || requestParameters.createRentalExtensionDecideRequest === undefined) {
      throw new runtime.RequiredError('createRentalExtensionDecideRequest','Required parameter requestParameters.createRentalExtensionDecideRequest was null or undefined when calling createRentalExtensionDecide.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/extensions/{extensionId}/decide`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"extensionId"}}`, encodeURIComponent(String(requestParameters.extensionId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRentalExtensionDecideRequestToJSON(requestParameters.createRentalExtensionDecideRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRentalExtensionDecideResponseFromJSON(jsonValue));
  }

  /**
   * Approve or decline a renter’s request for more days.
   */
  async createRentalExtensionDecide(requestParameters: CreateRentalExtensionDecideOperationRequest, initOverrides?: RequestInit): Promise<CreateRentalExtensionDecideResponse> {
    const response = await this.createRentalExtensionDecideRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record the return inspection: the checklist, photos, and optionally release the deposit.
   */
  async createRentalInspectRaw(requestParameters: CreateRentalInspectOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalInspect.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/inspect`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRentalInspectRequestToJSON(requestParameters.createRentalInspectRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Record the return inspection: the checklist, photos, and optionally release the deposit.
   */
  async createRentalInspect(requestParameters: CreateRentalInspectOperationRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalInspectRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy both labels for a booked rental: outbound to the renter, and the return label they use.
   */
  async createRentalLabelRaw(requestParameters: CreateRentalLabelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/labels`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Buy both labels for a booked rental: outbound to the renter, and the return label they use.
   */
  async createRentalLabel(requestParameters: CreateRentalLabelRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report a rental not returned (14 days past due): the deposit goes to you.
   */
  async createRentalNotReturnedRaw(requestParameters: CreateRentalNotReturnedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalNotReturned.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/not-returned`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Report a rental not returned (14 days past due): the deposit goes to you.
   */
  async createRentalNotReturned(requestParameters: CreateRentalNotReturnedRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalNotReturnedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Release the deposit now, without a claim.
   */
  async createRentalReleaseDepositRaw(requestParameters: CreateRentalReleaseDepositRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalReleaseDeposit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/release-deposit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Release the deposit now, without a claim.
   */
  async createRentalReleaseDeposit(requestParameters: CreateRentalReleaseDepositRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalReleaseDepositRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark a rental back with you. You then have 3 days to claim damage before the deposit goes back.
   */
  async createRentalReturnedRaw(requestParameters: CreateRentalReturnedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalReturned.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/returned`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Mark a rental back with you. You then have 3 days to claim damage before the deposit goes back.
   */
  async createRentalReturned(requestParameters: CreateRentalReturnedRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalReturnedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark a booked rental shipped, with at least 2 photos of its condition as it leaves (URLs you uploaded) — the evidence any later claim is judged against.
   */
  async createRentalShippedRaw(requestParameters: CreateRentalShippedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<RentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRentalShipped.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}/shipped`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRentalShippedRequestToJSON(requestParameters.createRentalShippedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => RentalResponseFromJSON(jsonValue));
  }

  /**
   * Mark a booked rental shipped, with at least 2 photos of its condition as it leaves (URLs you uploaded) — the evidence any later claim is judged against.
   */
  async createRentalShipped(requestParameters: CreateRentalShippedOperationRequest, initOverrides?: RequestInit): Promise<RentalResponse> {
    const response = await this.createRentalShippedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Read your USB postal scale: ok true with weightOz and stable, or ok false with reason (no_agent | not_capable | offline | failed | timeout).
   */
  async getDeviceScaleRaw(requestParameters: GetDeviceScaleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeviceScaleResponse>> {
    const queryParameters: any = {};

    if (requestParameters.agentId !== undefined) {
      queryParameters['agentId'] = requestParameters.agentId;
    }

    if (requestParameters.timeoutMs !== undefined) {
      queryParameters['timeoutMs'] = requestParameters.timeoutMs;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/devices/scale`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeviceScaleResponseFromJSON(jsonValue));
  }

  /**
   * Read your USB postal scale: ok true with weightOz and stable, or ok false with reason (no_agent | not_capable | offline | failed | timeout).
   */
  async getDeviceScale(requestParameters: GetDeviceScaleRequest = {}, initOverrides?: RequestInit): Promise<GetDeviceScaleResponse> {
    const response = await this.getDeviceScaleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each order carries its sale exactly as the order.created webhook sent it: salePrice, platformFee, taxCollected and shippingCharged in DOLLARS as JSON numbers (not decimal strings), feeSource (\"exact\" = the fee the marketplace charged, \"estimated\"), sku (the SKU of the listing), quantity (units), and lineItems: one entry per order row {lineKey, listingId, inventoryItemId, platformListingId (the MARKETPLACE listing id), sku (variant SKU, else the listing SKU), variantId, quantity, unitPrice (dollars per unit, rounded to the cent), total (dollars)}. A multi-item marketplace order is one order row per line sharing platformOrderId, each with its own lineKey. detailsPending: true (the sale was recorded before its price and buyer loaded), an order with no sale, or a sale with no listing behind it has null money and lineItems [] (sku and quantity are still given when known). channel is the business channel that sold it (retail, wholesale, auction, live, world, pos), purchaseOrderRef the buyer\'s PO number, and trade the on-account invoice behind a wholesale order {invoiceId, invoiceNumber, invoiceStatus (open, partial, overdue, paid, void), netDays, dueAt, totalCents, amountPaidCents, balanceCents} or null, and buyerCompany the trade buyer\'s business {id, name}: their company (id set), else their verified business name (id null), or null on a consumer order. orderNumber is the readable order number of a Crossly sale (NNN-NNNNNNN-NNNNNNN, the same number the buyer sees); null on other platforms, whose platformOrderId is readable. Show orderNumber ?? platformOrderId; platformOrderId stays the payment reference of a Crossly sale.
   * Get one order, with its sale price, fees, SKU and line items.
   */
  async getOrderRaw(requestParameters: GetOrderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrder.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderResponseFromJSON(jsonValue));
  }

  /**
   * Each order carries its sale exactly as the order.created webhook sent it: salePrice, platformFee, taxCollected and shippingCharged in DOLLARS as JSON numbers (not decimal strings), feeSource (\"exact\" = the fee the marketplace charged, \"estimated\"), sku (the SKU of the listing), quantity (units), and lineItems: one entry per order row {lineKey, listingId, inventoryItemId, platformListingId (the MARKETPLACE listing id), sku (variant SKU, else the listing SKU), variantId, quantity, unitPrice (dollars per unit, rounded to the cent), total (dollars)}. A multi-item marketplace order is one order row per line sharing platformOrderId, each with its own lineKey. detailsPending: true (the sale was recorded before its price and buyer loaded), an order with no sale, or a sale with no listing behind it has null money and lineItems [] (sku and quantity are still given when known). channel is the business channel that sold it (retail, wholesale, auction, live, world, pos), purchaseOrderRef the buyer\'s PO number, and trade the on-account invoice behind a wholesale order {invoiceId, invoiceNumber, invoiceStatus (open, partial, overdue, paid, void), netDays, dueAt, totalCents, amountPaidCents, balanceCents} or null, and buyerCompany the trade buyer\'s business {id, name}: their company (id set), else their verified business name (id null), or null on a consumer order. orderNumber is the readable order number of a Crossly sale (NNN-NNNNNNN-NNNNNNN, the same number the buyer sees); null on other platforms, whose platformOrderId is readable. Show orderNumber ?? platformOrderId; platformOrderId stays the payment reference of a Crossly sale.
   * Get one order, with its sale price, fees, SKU and line items.
   */
  async getOrder(requestParameters: GetOrderRequest, initOverrides?: RequestInit): Promise<GetOrderResponse> {
    const response = await this.getOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether this order can be cancelled, and which reason codes the marketplace accepts.
   */
  async getOrderCancelEligibilityRaw(requestParameters: GetOrderCancelEligibilityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderCancelEligibilityResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderCancelEligibility.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/cancel-eligibility`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderCancelEligibilityResponseFromJSON(jsonValue));
  }

  /**
   * Whether this order can be cancelled, and which reason codes the marketplace accepts.
   */
  async getOrderCancelEligibility(requestParameters: GetOrderCancelEligibilityRequest, initOverrides?: RequestInit): Promise<GetOrderCancelEligibilityResponse> {
    const response = await this.getOrderCancelEligibilityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The buyer\'s cancel request on this order (state, deadline to answer, what the buyer gets back), or null.
   */
  async getOrderCancelRequestRaw(requestParameters: GetOrderCancelRequestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderCancelRequestResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderCancelRequest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/cancel-request`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderCancelRequestResponseFromJSON(jsonValue));
  }

  /**
   * The buyer\'s cancel request on this order (state, deadline to answer, what the buyer gets back), or null.
   */
  async getOrderCancelRequest(requestParameters: GetOrderCancelRequestRequest, initOverrides?: RequestInit): Promise<GetOrderCancelRequestResponse> {
    const response = await this.getOrderCancelRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Tab badge counts by status.
   */
  async getOrderCountRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<{ [key: string]: number; }>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/counts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse<any>(response);
  }

  /**
   * Tab badge counts by status.
   */
  async getOrderCount(initOverrides?: RequestInit): Promise<{ [key: string]: number; }> {
    const response = await this.getOrderCountRaw(initOverrides);
    return await response.value();
  }

  /**
   * Crossly pulls the doorstep photo from whoever has it (the carrier API, e.g. UPS; Trackified when its tracking carries one; the marketplace when its payload does) and stores it on the order. state is found | none | not_delivered; source / sourceLabel say where it came from (\"From UPS\", \"Added by you\"); checked lists who was asked when there is none. Carriers often attach the photo hours after delivery.
   * The courier\'s delivery photo for this order, pulled automatically, with where it came from.
   */
  async getOrderDeliveryPhotoRaw(requestParameters: GetOrderDeliveryPhotoRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderDeliveryPhotoResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderDeliveryPhoto.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/delivery-photo`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderDeliveryPhotoResponseFromJSON(jsonValue));
  }

  /**
   * Crossly pulls the doorstep photo from whoever has it (the carrier API, e.g. UPS; Trackified when its tracking carries one; the marketplace when its payload does) and stores it on the order. state is found | none | not_delivered; source / sourceLabel say where it came from (\"From UPS\", \"Added by you\"); checked lists who was asked when there is none. Carriers often attach the photo hours after delivery.
   * The courier\'s delivery photo for this order, pulled automatically, with where it came from.
   */
  async getOrderDeliveryPhoto(requestParameters: GetOrderDeliveryPhotoRequest, initOverrides?: RequestInit): Promise<GetOrderDeliveryPhotoResponse> {
    const response = await this.getOrderDeliveryPhotoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns the packing capture and its attestation verdict, the seal comparison (dispatch vs arrival), the buyer\'s arrival-condition state, and the identified units that shipped. Absence is reported as absence — an empty section means nothing was recorded, never that nothing happened.
   * Everything recorded about how this order was packed and how it arrived.
   */
  async getOrderEvidenceRaw(requestParameters: GetOrderEvidenceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderEvidenceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderEvidence.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/evidence`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderEvidenceResponseFromJSON(jsonValue));
  }

  /**
   * Returns the packing capture and its attestation verdict, the seal comparison (dispatch vs arrival), the buyer\'s arrival-condition state, and the identified units that shipped. Absence is reported as absence — an empty section means nothing was recorded, never that nothing happened.
   * Everything recorded about how this order was packed and how it arrived.
   */
  async getOrderEvidence(requestParameters: GetOrderEvidenceRequest, initOverrides?: RequestInit): Promise<GetOrderEvidenceResponse> {
    const response = await this.getOrderEvidenceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The order\'s shipping label as a PDF sized for printing (cropped, upright, fitted).
   */
  async getOrderLabelPrintRaw(requestParameters: GetOrderLabelPrintRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<Blob>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderLabelPrint.');
    }

    const queryParameters: any = {};

    if (requestParameters.size !== undefined) {
      queryParameters['size'] = requestParameters.size;
    }

    if (requestParameters.flip !== undefined) {
      queryParameters['flip'] = requestParameters.flip;
    }

    if (requestParameters.parcelId !== undefined) {
      queryParameters['parcelId'] = requestParameters.parcelId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/label/print`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.BlobApiResponse(response);
  }

  /**
   * The order\'s shipping label as a PDF sized for printing (cropped, upright, fitted).
   */
  async getOrderLabelPrint(requestParameters: GetOrderLabelPrintRequest, initOverrides?: RequestInit): Promise<Blob> {
    const response = await this.getOrderLabelPrintRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The order\'s buyer chat thread on the marketplace (separate from listing comments): { orderId, platform, messages: [{ id, sender (buyer|seller|platform), body, sentAt, attachments? }], canSend }, oldest message first.
   */
  async getOrderOrderChatRaw(requestParameters: GetOrderOrderChatRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderOrderChatResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderOrderChat.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/order-chat`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderOrderChatResponseFromJSON(jsonValue));
  }

  /**
   * The order\'s buyer chat thread on the marketplace (separate from listing comments): { orderId, platform, messages: [{ id, sender (buyer|seller|platform), body, sentAt, attachments? }], canSend }, oldest message first.
   */
  async getOrderOrderChat(requestParameters: GetOrderOrderChatRequest, initOverrides?: RequestInit): Promise<GetOrderOrderChatResponse> {
    const response = await this.getOrderOrderChatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Single-order packing slip PDF.
   */
  async getOrderPackingSlipRaw(requestParameters: GetOrderPackingSlipRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<Blob>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderPackingSlip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/packing-slip`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.BlobApiResponse(response);
  }

  /**
   * Single-order packing slip PDF.
   */
  async getOrderPackingSlip(requestParameters: GetOrderPackingSlipRequest, initOverrides?: RequestInit): Promise<Blob> {
    const response = await this.getOrderPackingSlipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The items to pull for a batch of orders, grouped by storage bin: groups[{bin, lines[{orderId, orderNumber, platform, title, sku, quantity, buyer}]}], orderCount, itemCount. orderIds (comma list, at most 500) or every order still to ship; storefrontId for one store; format=pdf for the printable list.
   */
  async getOrderPickListRaw(requestParameters: GetOrderPickListRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderPickListResponse>> {
    const queryParameters: any = {};

    if (requestParameters.orderIds !== undefined) {
      queryParameters['orderIds'] = requestParameters.orderIds;
    }

    if (requestParameters.format !== undefined) {
      queryParameters['format'] = requestParameters.format;
    }

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/pick-list`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderPickListResponseFromJSON(jsonValue));
  }

  /**
   * The items to pull for a batch of orders, grouped by storage bin: groups[{bin, lines[{orderId, orderNumber, platform, title, sku, quantity, buyer}]}], orderCount, itemCount. orderIds (comma list, at most 500) or every order still to ship; storefrontId for one store; format=pdf for the printable list.
   */
  async getOrderPickList(requestParameters: GetOrderPickListRequest = {}, initOverrides?: RequestInit): Promise<GetOrderPickListResponse> {
    const response = await this.getOrderPickListRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What buying a marketplace label offers for this order (weight tiers, mailbox state).
   */
  async getOrderPlatformLabelOptionRaw(requestParameters: GetOrderPlatformLabelOptionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderPlatformLabelOptionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderPlatformLabelOption.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/options`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderPlatformLabelOptionResponseFromJSON(jsonValue));
  }

  /**
   * What buying a marketplace label offers for this order (weight tiers, mailbox state).
   */
  async getOrderPlatformLabelOption(requestParameters: GetOrderPlatformLabelOptionRequest, initOverrides?: RequestInit): Promise<GetOrderPlatformLabelOptionResponse> {
    const response = await this.getOrderPlatformLabelOptionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A fresh link to the marketplace\'s own packing slip PDF.
   */
  async getOrderPlatformLabelPackingSlipRaw(requestParameters: GetOrderPlatformLabelPackingSlipRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UrlExpiresInSecondsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderPlatformLabelPackingSlip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/packing-slip`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UrlExpiresInSecondsResponseFromJSON(jsonValue));
  }

  /**
   * A fresh link to the marketplace\'s own packing slip PDF.
   */
  async getOrderPlatformLabelPackingSlip(requestParameters: GetOrderPlatformLabelPackingSlipRequest, initOverrides?: RequestInit): Promise<UrlExpiresInSecondsResponse> {
    const response = await this.getOrderPlatformLabelPackingSlipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The marketplace\'s shipment for an order (package, label, tracking). Records a label found on it.
   */
  async getOrderPlatformLabelStateRaw(requestParameters: GetOrderPlatformLabelStateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderWhatnotShipmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderPlatformLabelState.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/state`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderWhatnotShipmentResponseFromJSON(jsonValue));
  }

  /**
   * The marketplace\'s shipment for an order (package, label, tracking). Records a label found on it.
   */
  async getOrderPlatformLabelState(requestParameters: GetOrderPlatformLabelStateRequest, initOverrides?: RequestInit): Promise<GetOrderWhatnotShipmentResponse> {
    const response = await this.getOrderPlatformLabelStateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A fresh, short-lived link to the marketplace\'s label sheet. Never stored.
   */
  async getOrderPlatformLabelUrlRaw(requestParameters: GetOrderPlatformLabelUrlRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UrlExpiresInSecondsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderPlatformLabelUrl.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/platform-label/url`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UrlExpiresInSecondsResponseFromJSON(jsonValue));
  }

  /**
   * A fresh, short-lived link to the marketplace\'s label sheet. Never stored.
   */
  async getOrderPlatformLabelUrl(requestParameters: GetOrderPlatformLabelUrlRequest, initOverrides?: RequestInit): Promise<UrlExpiresInSecondsResponse> {
    const response = await this.getOrderPlatformLabelUrlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Proof-of-delivery evidence from the carrier\'s scan record (PDF, or JSON).
   */
  async getOrderProofOfDeliveryRaw(requestParameters: GetOrderProofOfDeliveryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderProofOfDeliveryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderProofOfDelivery.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/proof-of-delivery`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderProofOfDeliveryResponseFromJSON(jsonValue));
  }

  /**
   * Proof-of-delivery evidence from the carrier\'s scan record (PDF, or JSON).
   */
  async getOrderProofOfDelivery(requestParameters: GetOrderProofOfDeliveryRequest, initOverrides?: RequestInit): Promise<GetOrderProofOfDeliveryResponse> {
    const response = await this.getOrderProofOfDeliveryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What a refund on this order may be, from the platform\'s declared capability: whether Crossly can refund it at all, full and/or partial, what a partial is measured against (total = what the buyer paid, item = the item price only), whether it may precede shipment, the platform\'s own reason keys (when listed, a refund\'s reason must be one of them), whether a comment is sent, whether the refund IS cancelling the sale (cancelsSale: Mercari, full only), whether the window closes when the order completes (untilCompleted; windowClosed = it has) and a one-line note on what the platform does not allow.
   */
  async getOrderRefundOptionRaw(requestParameters: GetOrderRefundOptionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderRefundOptionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderRefundOption.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/refund-options`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderRefundOptionResponseFromJSON(jsonValue));
  }

  /**
   * What a refund on this order may be, from the platform\'s declared capability: whether Crossly can refund it at all, full and/or partial, what a partial is measured against (total = what the buyer paid, item = the item price only), whether it may precede shipment, the platform\'s own reason keys (when listed, a refund\'s reason must be one of them), whether a comment is sent, whether the refund IS cancelling the sale (cancelsSale: Mercari, full only), whether the window closes when the order completes (untilCompleted; windowClosed = it has) and a one-line note on what the platform does not allow.
   */
  async getOrderRefundOption(requestParameters: GetOrderRefundOptionRequest, initOverrides?: RequestInit): Promise<GetOrderRefundOptionResponse> {
    const response = await this.getOrderRefundOptionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who collected sales tax on one Crossly marketplace order, where, and the seller notice.
   */
  async getOrderSalesTaxRaw(requestParameters: GetOrderSalesTaxRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderSalesTaxResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderSalesTax.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/sales-tax`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderSalesTaxResponseFromJSON(jsonValue));
  }

  /**
   * Who collected sales tax on one Crossly marketplace order, where, and the seller notice.
   */
  async getOrderSalesTax(requestParameters: GetOrderSalesTaxRequest, initOverrides?: RequestInit): Promise<GetOrderSalesTaxResponse> {
    const response = await this.getOrderSalesTaxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One SCAN form; a queued form is re-read from the carrier and its PDF appears once built.
   */
  async getOrderScanFormRaw(requestParameters: GetOrderScanFormRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderScanFormResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderScanForm.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/scan-forms/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderScanFormResponseFromJSON(jsonValue));
  }

  /**
   * One SCAN form; a queued form is re-read from the carrier and its PDF appears once built.
   */
  async getOrderScanForm(requestParameters: GetOrderScanFormRequest, initOverrides?: RequestInit): Promise<GetOrderScanFormResponse> {
    const response = await this.getOrderScanFormRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One ship-together group. 404 once a member shipped or was cancelled.
   */
  async getOrderShipGroupRaw(requestParameters: GetOrderShipGroupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderShipGroupResponse>> {
    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling getOrderShipGroup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/ship-groups/{key}`.replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderShipGroupResponseFromJSON(jsonValue));
  }

  /**
   * One ship-together group. 404 once a member shipped or was cancelled.
   */
  async getOrderShipGroup(requestParameters: GetOrderShipGroupRequest, initOverrides?: RequestInit): Promise<GetOrderShipGroupResponse> {
    const response = await this.getOrderShipGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An order can ship in more than one box: eBay allows a second label, Poshmark sells up to ten additional ones, and a bundle can need two. The order record carries only the PRIMARY parcel, so this is the only place the rest are visible. totalLabelCostCents sums every non-voided parcel — reading label cost off the order understates a multi-parcel order by a whole label.
   * List the parcels an order shipped in.
   */
  async getOrderShipmentRaw(requestParameters: GetOrderShipmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderShipmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderShipment.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/shipments`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderShipmentResponseFromJSON(jsonValue));
  }

  /**
   * An order can ship in more than one box: eBay allows a second label, Poshmark sells up to ten additional ones, and a bundle can need two. The order record carries only the PRIMARY parcel, so this is the only place the rest are visible. totalLabelCostCents sums every non-voided parcel — reading label cost off the order understates a multi-parcel order by a whole label.
   * List the parcels an order shipped in.
   */
  async getOrderShipment(requestParameters: GetOrderShipmentRequest, initOverrides?: RequestInit): Promise<GetOrderShipmentResponse> {
    const response = await this.getOrderShipmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store’s protection rules (insure orders over an amount, require a signature over an amount) applied to this order’s total, whether the label crosses a border and, when it does, the order’s lines as customs items. Send any of insurance / signature / customs on POST /v1/orders/{id}/rates to change them; the quoted rates include the add-on cost and the label bought from one carries them.
   * Insurance, signature and customs starting values for a Crossly Shipping label.
   */
  async getOrderShippingProtectionRaw(requestParameters: GetOrderShippingProtectionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderShippingProtectionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderShippingProtection.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/shipping-protection`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderShippingProtectionResponseFromJSON(jsonValue));
  }

  /**
   * The store’s protection rules (insure orders over an amount, require a signature over an amount) applied to this order’s total, whether the label crosses a border and, when it does, the order’s lines as customs items. Send any of insurance / signature / customs on POST /v1/orders/{id}/rates to change them; the quoted rates include the add-on cost and the label bought from one carries them.
   * Insurance, signature and customs starting values for a Crossly Shipping label.
   */
  async getOrderShippingProtection(requestParameters: GetOrderShippingProtectionRequest, initOverrides?: RequestInit): Promise<GetOrderShippingProtectionResponse> {
    const response = await this.getOrderShippingProtectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The suggested parcel for this order: source (learned | box | item | none), presetId, presetName, lengthIn, widthIn, heightIn, weightOz, sampleSize.
   */
  async getOrderSuggestedParcelRaw(requestParameters: GetOrderSuggestedParcelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderSuggestedParcelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderSuggestedParcel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/suggested-parcel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderSuggestedParcelResponseFromJSON(jsonValue));
  }

  /**
   * The suggested parcel for this order: source (learned | box | item | none), presetId, presetName, lengthIn, widthIn, heightIn, weightOz, sampleSize.
   */
  async getOrderSuggestedParcel(requestParameters: GetOrderSuggestedParcelRequest, initOverrides?: RequestInit): Promise<GetOrderSuggestedParcelResponse> {
    const response = await this.getOrderSuggestedParcelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A fresh link to Whatnot\'s packing slip PDF.
   */
  async getOrderWhatnotPackingSlipRaw(requestParameters: GetOrderWhatnotPackingSlipRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UrlExpiresInSecondsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderWhatnotPackingSlip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/whatnot/packing-slip`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UrlExpiresInSecondsResponseFromJSON(jsonValue));
  }

  /**
   * A fresh link to Whatnot\'s packing slip PDF.
   */
  async getOrderWhatnotPackingSlip(requestParameters: GetOrderWhatnotPackingSlipRequest, initOverrides?: RequestInit): Promise<UrlExpiresInSecondsResponse> {
    const response = await this.getOrderWhatnotPackingSlipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whatnot shipment for an order (package, label, tracking). Records a label found on it.
   */
  async getOrderWhatnotShipmentRaw(requestParameters: GetOrderWhatnotShipmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOrderWhatnotShipmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOrderWhatnotShipment.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/whatnot/shipment`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOrderWhatnotShipmentResponseFromJSON(jsonValue));
  }

  /**
   * Whatnot shipment for an order (package, label, tracking). Records a label found on it.
   */
  async getOrderWhatnotShipment(requestParameters: GetOrderWhatnotShipmentRequest, initOverrides?: RequestInit): Promise<GetOrderWhatnotShipmentResponse> {
    const response = await this.getOrderWhatnotShipmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One rental: its timeline, both sides’ condition photos, payments, extensions and what can be done next.
   */
  async getRentalRaw(requestParameters: GetRentalRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRentalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getRental.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRentalResponseFromJSON(jsonValue));
  }

  /**
   * One rental: its timeline, both sides’ condition photos, payments, extensions and what can be done next.
   */
  async getRental(requestParameters: GetRentalRequest, initOverrides?: RequestInit): Promise<GetRentalResponse> {
    const response = await this.getRentalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every rentable item’s bookings (per unit), turnaround buffers and blackouts between two dates (≤ 93 days).
   */
  async getRentalCalendarRaw(requestParameters: GetRentalCalendarRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRentalCalendarResponse>> {
    if (requestParameters.from === null || requestParameters.from === undefined) {
      throw new runtime.RequiredError('from','Required parameter requestParameters.from was null or undefined when calling getRentalCalendar.');
    }

    if (requestParameters.to === null || requestParameters.to === undefined) {
      throw new runtime.RequiredError('to','Required parameter requestParameters.to was null or undefined when calling getRentalCalendar.');
    }

    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.platformListingId !== undefined) {
      queryParameters['platformListingId'] = requestParameters.platformListingId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/calendar`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRentalCalendarResponseFromJSON(jsonValue));
  }

  /**
   * Every rentable item’s bookings (per unit), turnaround buffers and blackouts between two dates (≤ 93 days).
   */
  async getRentalCalendar(requestParameters: GetRentalCalendarRequest, initOverrides?: RequestInit): Promise<GetRentalCalendarResponse> {
    const response = await this.getRentalCalendarRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An inventory item’s rentals: units out with a renter now (reserved on the item), upcoming bookings and returns waiting for inspection.
   */
  async getRentalInventoryRaw(requestParameters: GetRentalInventoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRentalInventoryResponse>> {
    if (requestParameters.inventoryItemId === null || requestParameters.inventoryItemId === undefined) {
      throw new runtime.RequiredError('inventoryItemId','Required parameter requestParameters.inventoryItemId was null or undefined when calling getRentalInventory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/inventory/{inventoryItemId}`.replace(`{${"inventoryItemId"}}`, encodeURIComponent(String(requestParameters.inventoryItemId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRentalInventoryResponseFromJSON(jsonValue));
  }

  /**
   * An inventory item’s rentals: units out with a renter now (reserved on the item), upcoming bookings and returns waiting for inspection.
   */
  async getRentalInventory(requestParameters: GetRentalInventoryRequest, initOverrides?: RequestInit): Promise<GetRentalInventoryResponse> {
    const response = await this.getRentalInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your items on layaway (active and paid off). Do not ship an active one: its order moves to needs_fulfillment when paid in full.
   */
  async listLayawaysRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLayawaysResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/layaways`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLayawaysResponseFromJSON(jsonValue));
  }

  /**
   * Your items on layaway (active and paid off). Do not ship an active one: its order moves to needs_fulfillment when paid in full.
   */
  async listLayaways(initOverrides?: RequestInit): Promise<ListLayawaysResponse> {
    const response = await this.listLayawaysRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your show boxes: every buyer’s orders from one live show, to ship together.
   */
  async listLiveShipmentsRaw(requestParameters: ListLiveShipmentsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLiveShipmentsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.streamId !== undefined) {
      queryParameters['streamId'] = requestParameters.streamId;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-shipments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLiveShipmentsResponseFromJSON(jsonValue));
  }

  /**
   * Your show boxes: every buyer’s orders from one live show, to ship together.
   */
  async listLiveShipments(requestParameters: ListLiveShipmentsRequest = {}, initOverrides?: RequestInit): Promise<ListLiveShipmentsResponse> {
    const response = await this.listLiveShipmentsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A show’s sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it, waits for its ship fee or shipped it, and the tracking.
   */
  async listLiveStreamVaultFulfilmentRaw(requestParameters: ListLiveStreamVaultFulfilmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLiveStreamVaultFulfilmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listLiveStreamVaultFulfilment.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/live-streams/{id}/vault-fulfilment`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLiveStreamVaultFulfilmentResponseFromJSON(jsonValue));
  }

  /**
   * A show’s sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it, waits for its ship fee or shipped it, and the tracking.
   */
  async listLiveStreamVaultFulfilment(requestParameters: ListLiveStreamVaultFulfilmentRequest, initOverrides?: RequestInit): Promise<ListLiveStreamVaultFulfilmentResponse> {
    const response = await this.listLiveStreamVaultFulfilmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buyer cancel requests still waiting on you, newest first.
   */
  async listOrderCancelRequestsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrderCancelRequestsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/cancel-requests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrderCancelRequestsResponseFromJSON(jsonValue));
  }

  /**
   * Buyer cancel requests still waiting on you, newest first.
   */
  async listOrderCancelRequests(initOverrides?: RequestInit): Promise<ListOrderCancelRequestsResponse> {
    const response = await this.listOrderCancelRequestsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Orders with a purchased Crossly Shipping label a courier can collect or a SCAN form can cover, grouped by carrier.
   */
  async listOrderPickupReadyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrderPickupReadyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/pickup-ready`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrderPickupReadyResponseFromJSON(jsonValue));
  }

  /**
   * Orders with a purchased Crossly Shipping label a courier can collect or a SCAN form can cover, grouped by carrier.
   */
  async listOrderPickupReady(initOverrides?: RequestInit): Promise<ListOrderPickupReadyResponse> {
    const response = await this.listOrderPickupReadyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Booked carrier pickups, newest first.
   */
  async listOrderPickupsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrderPickupsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/pickups`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrderPickupsResponseFromJSON(jsonValue));
  }

  /**
   * Booked carrier pickups, newest first.
   */
  async listOrderPickups(initOverrides?: RequestInit): Promise<ListOrderPickupsResponse> {
    const response = await this.listOrderPickupsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every refund requested on this order through the API or a cancel, newest first (amounts in dollars).
   */
  async listOrderRefundsRaw(requestParameters: ListOrderRefundsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrderRefundsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listOrderRefunds.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/refunds`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrderRefundsResponseFromJSON(jsonValue));
  }

  /**
   * Every refund requested on this order through the API or a cancel, newest first (amounts in dollars).
   */
  async listOrderRefunds(requestParameters: ListOrderRefundsRequest, initOverrides?: RequestInit): Promise<ListOrderRefundsResponse> {
    const response = await this.listOrderRefundsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * SCAN forms, newest first.
   */
  async listOrderScanFormsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrderScanFormsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/scan-forms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrderScanFormsResponseFromJSON(jsonValue));
  }

  /**
   * SCAN forms, newest first.
   */
  async listOrderScanForms(initOverrides?: RequestInit): Promise<ListOrderScanFormsResponse> {
    const response = await this.listOrderScanFormsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Unshipped orders that go to the same buyer at the same address (any marketplace), grouped so they can ship as one parcel with one label. Biggest group first.
   */
  async listOrderShipGroupsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrderShipGroupsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/ship-groups`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrderShipGroupsResponseFromJSON(jsonValue));
  }

  /**
   * Unshipped orders that go to the same buyer at the same address (any marketplace), grouped so they can ship as one parcel with one label. Biggest group first.
   */
  async listOrderShipGroups(initOverrides?: RequestInit): Promise<ListOrderShipGroupsResponse> {
    const response = await this.listOrderShipGroupsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The dispute-time read: what physically went out. An empty list means no identity was recorded, which is not the same as the order having no units.
   * List the identified units that shipped on an order.
   */
  async listOrderUnitsRaw(requestParameters: ListOrderUnitsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrderUnitsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listOrderUnits.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/units`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrderUnitsResponseFromJSON(jsonValue));
  }

  /**
   * The dispute-time read: what physically went out. An empty list means no identity was recorded, which is not the same as the order having no units.
   * List the identified units that shipped on an order.
   */
  async listOrderUnits(requestParameters: ListOrderUnitsRequest, initOverrides?: RequestInit): Promise<ListOrderUnitsResponse> {
    const response = await this.listOrderUnitsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each order carries its sale exactly as the order.created webhook sent it: salePrice, platformFee, taxCollected and shippingCharged in DOLLARS as JSON numbers (not decimal strings), feeSource (\"exact\" = the fee the marketplace charged, \"estimated\"), sku (the SKU of the listing), quantity (units), and lineItems: one entry per order row {lineKey, listingId, inventoryItemId, platformListingId (the MARKETPLACE listing id), sku (variant SKU, else the listing SKU), variantId, quantity, unitPrice (dollars per unit, rounded to the cent), total (dollars)}. A multi-item marketplace order is one order row per line sharing platformOrderId, each with its own lineKey. detailsPending: true (the sale was recorded before its price and buyer loaded), an order with no sale, or a sale with no listing behind it has null money and lineItems [] (sku and quantity are still given when known). channel is the business channel that sold it (retail, wholesale, auction, live, world, pos), purchaseOrderRef the buyer\'s PO number, and trade the on-account invoice behind a wholesale order {invoiceId, invoiceNumber, invoiceStatus (open, partial, overdue, paid, void), netDays, dueAt, totalCents, amountPaidCents, balanceCents} or null, and buyerCompany the trade buyer\'s business {id, name}: their company (id set), else their verified business name (id null), or null on a consumer order. orderNumber is the readable order number of a Crossly sale (NNN-NNNNNNN-NNNNNNN, the same number the buyer sees); null on other platforms, whose platformOrderId is readable. Show orderNumber ?? platformOrderId; platformOrderId stays the payment reference of a Crossly sale.
   * List orders, each with its sale price, fees, SKU and line items.
   */
  async listOrdersRaw(requestParameters: ListOrdersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOrdersResponse>> {
    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.channel !== undefined) {
      queryParameters['channel'] = requestParameters.channel;
    }

    if (requestParameters.details !== undefined) {
      queryParameters['details'] = requestParameters.details;
    }

    if (requestParameters.unlinked !== undefined) {
      queryParameters['unlinked'] = requestParameters.unlinked;
    }

    if (requestParameters.orderNumber !== undefined) {
      queryParameters['orderNumber'] = requestParameters.orderNumber;
    }

    if (requestParameters.updatedSince !== undefined) {
      queryParameters['updatedSince'] = (requestParameters.updatedSince as any).toISOString();
    }

    if (requestParameters.assignee !== undefined) {
      queryParameters['assignee'] = requestParameters.assignee;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOrdersResponseFromJSON(jsonValue));
  }

  /**
   * Each order carries its sale exactly as the order.created webhook sent it: salePrice, platformFee, taxCollected and shippingCharged in DOLLARS as JSON numbers (not decimal strings), feeSource (\"exact\" = the fee the marketplace charged, \"estimated\"), sku (the SKU of the listing), quantity (units), and lineItems: one entry per order row {lineKey, listingId, inventoryItemId, platformListingId (the MARKETPLACE listing id), sku (variant SKU, else the listing SKU), variantId, quantity, unitPrice (dollars per unit, rounded to the cent), total (dollars)}. A multi-item marketplace order is one order row per line sharing platformOrderId, each with its own lineKey. detailsPending: true (the sale was recorded before its price and buyer loaded), an order with no sale, or a sale with no listing behind it has null money and lineItems [] (sku and quantity are still given when known). channel is the business channel that sold it (retail, wholesale, auction, live, world, pos), purchaseOrderRef the buyer\'s PO number, and trade the on-account invoice behind a wholesale order {invoiceId, invoiceNumber, invoiceStatus (open, partial, overdue, paid, void), netDays, dueAt, totalCents, amountPaidCents, balanceCents} or null, and buyerCompany the trade buyer\'s business {id, name}: their company (id set), else their verified business name (id null), or null on a consumer order. orderNumber is the readable order number of a Crossly sale (NNN-NNNNNNN-NNNNNNN, the same number the buyer sees); null on other platforms, whose platformOrderId is readable. Show orderNumber ?? platformOrderId; platformOrderId stays the payment reference of a Crossly sale.
   * List orders, each with its sale price, fees, SKU and line items.
   */
  async listOrders(requestParameters: ListOrdersRequest = {}, initOverrides?: RequestInit): Promise<ListOrdersResponse> {
    const response = await this.listOrdersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Active rentals and history, filtered by view, status, dates, item or a search.
   */
  async listRentalHistoryRaw(requestParameters: ListRentalHistoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListRentalHistoryResponse>> {
    const queryParameters: any = {};

    if (requestParameters.view !== undefined) {
      queryParameters['view'] = requestParameters.view;
    }

    if (requestParameters.status) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.platformListingId !== undefined) {
      queryParameters['platformListingId'] = requestParameters.platformListingId;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.offset !== undefined) {
      queryParameters['offset'] = requestParameters.offset;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals/history`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListRentalHistoryResponseFromJSON(jsonValue));
  }

  /**
   * Active rentals and history, filtered by view, status, dates, item or a search.
   */
  async listRentalHistory(requestParameters: ListRentalHistoryRequest = {}, initOverrides?: RequestInit): Promise<ListRentalHistoryResponse> {
    const response = await this.listRentalHistoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rentals of your items, with the ship-to and the outbound label.
   */
  async listRentalsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListRentalsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/rentals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListRentalsResponseFromJSON(jsonValue));
  }

  /**
   * Rentals of your items, with the ship-to and the outbound label.
   */
  async listRentals(initOverrides?: RequestInit): Promise<ListRentalsResponse> {
    const response = await this.listRentalsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Update order (status, notes, tracking).
   */
  async updateOrderRaw(requestParameters: UpdateOrderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateOrder.');
    }

    if (requestParameters.updateOrderRequest === null || requestParameters.updateOrderRequest === undefined) {
      throw new runtime.RequiredError('updateOrderRequest','Required parameter requestParameters.updateOrderRequest was null or undefined when calling updateOrder.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateOrderRequestToJSON(requestParameters.updateOrderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderResponseFromJSON(jsonValue));
  }

  /**
   * Update order (status, notes, tracking).
   */
  async updateOrder(requestParameters: UpdateOrderOperationRequest, initOverrides?: RequestInit): Promise<UpdateOrderResponse> {
    const response = await this.updateOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Assign many orders to a teammate, round robin across several, or unassign them (null).
   */
  async updateOrderAssigneeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderAssigneeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/assignee`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderAssigneeResponseFromJSON(jsonValue));
  }

  /**
   * Assign many orders to a teammate, round robin across several, or unassign them (null).
   */
  async updateOrderAssignee(initOverrides?: RequestInit): Promise<UpdateOrderAssigneeResponse> {
    const response = await this.updateOrderAssigneeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Assign one order to a teammate, or unassign it (null).
   */
  async updateOrderAssigneeByIdRaw(requestParameters: UpdateOrderAssigneeByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderAssigneeByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateOrderAssigneeById.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/orders/{id}/assignee`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderAssigneeByIdResponseFromJSON(jsonValue));
  }

  /**
   * Assign one order to a teammate, or unassign it (null).
   */
  async updateOrderAssigneeById(requestParameters: UpdateOrderAssigneeByIdRequest, initOverrides?: RequestInit): Promise<UpdateOrderAssigneeByIdResponse> {
    const response = await this.updateOrderAssigneeByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetOrderLabelPrintSizeEnum {
  _4x6 = '4x6',
  Letter = 'letter',
  A4 = 'a4',
  Native = 'native'
}
export enum GetOrderLabelPrintFlipEnum {
  _0 = '0',
  _1 = '1',
  True = 'true',
  False = 'false'
}
export enum GetOrderPickListFormatEnum {
  Json = 'json',
  Pdf = 'pdf'
}
export enum ListLiveShipmentsStatusEnum {
  Open = 'open',
  Shipped = 'shipped'
}
export enum ListOrdersChannelEnum {
  Retail = 'retail',
  Wholesale = 'wholesale',
  Auction = 'auction',
  Live = 'live',
  World = 'world',
  Pos = 'pos',
  Rental = 'rental'
}
export enum ListOrdersDetailsEnum {
  Pending = 'pending'
}
export enum ListOrdersUnlinkedEnum {
  _1 = '1',
  True = 'true',
  _0 = '0',
  False = 'false'
}
export enum ListRentalHistoryViewEnum {
  Active = 'active',
  All = 'all',
  History = 'history'
}
