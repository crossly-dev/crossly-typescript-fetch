import * as runtime from '../runtime.ts';
import {
  CreateBookExpenseImportResponse,
  CreateBookExpenseImportResponseFromJSON,
  CreateBookExpenseImportResponseToJSON,
  CreateBookExpenseRequest,
  CreateBookExpenseRequestFromJSON,
  CreateBookExpenseRequestToJSON,
  CreateBookExpenseResponse,
  CreateBookExpenseResponseFromJSON,
  CreateBookExpenseResponseToJSON,
  CreateBookReceiptInboxReceiptAcceptResponse,
  CreateBookReceiptInboxReceiptAcceptResponseFromJSON,
  CreateBookReceiptInboxReceiptAcceptResponseToJSON,
  CreateBookReceiptInboxReceiptDismissResponse,
  CreateBookReceiptInboxReceiptDismissResponseFromJSON,
  CreateBookReceiptInboxReceiptDismissResponseToJSON,
  DeleteStoryResponse,
  DeleteStoryResponseFromJSON,
  DeleteStoryResponseToJSON,
  GetBook1099kResponse,
  GetBook1099kResponseFromJSON,
  GetBook1099kResponseToJSON,
  GetBookExpenseResponse,
  GetBookExpenseResponseFromJSON,
  GetBookExpenseResponseToJSON,
  GetBookNexusResponse,
  GetBookNexusResponseFromJSON,
  GetBookNexusResponseToJSON,
  GetBookReceiptInboxReceiptResponse,
  GetBookReceiptInboxReceiptResponseFromJSON,
  GetBookReceiptInboxReceiptResponseToJSON,
  GetBookReceiptInboxResponse,
  GetBookReceiptInboxResponseFromJSON,
  GetBookReceiptInboxResponseToJSON,
  GetBookResponse,
  GetBookResponseFromJSON,
  GetBookResponseToJSON,
  GetBookTaxProfileResponse,
  GetBookTaxProfileResponseFromJSON,
  GetBookTaxProfileResponseToJSON,
  GetBookTransactionResponse,
  GetBookTransactionResponseFromJSON,
  GetBookTransactionResponseToJSON,
  UpdateBook1099kRequest,
  UpdateBook1099kRequestFromJSON,
  UpdateBook1099kRequestToJSON,
  UpdateBookExpenseRequest,
  UpdateBookExpenseRequestFromJSON,
  UpdateBookExpenseRequestToJSON,
  UpdateBookTaxProfileRequest,
  UpdateBookTaxProfileRequestFromJSON,
  UpdateBookTaxProfileRequestToJSON,
} from '../models/index.ts';

export interface CreateBookExpenseOperationRequest {
  createBookExpenseRequest: CreateBookExpenseRequest;
}

export interface CreateBookReceiptInboxReceiptAcceptRequest {
  id: string;
}

export interface CreateBookReceiptInboxReceiptDismissRequest {
  id: string;
}

export interface DeleteBookExpenseRequest {
  id: string;
}

export interface GetBookRequest {
  year?: number;
  period?: GetBookPeriodEnum;
  tz?: string;
}

export interface GetBook1099kRequest {
  year?: number;
}

export interface GetBookExpenseRequest {
  year?: number;
  period?: GetBookExpensePeriodEnum;
  category?: string;
  page?: number;
  size?: number;
}

export interface GetBookReceiptInboxReceiptRequest {
  status?: GetBookReceiptInboxReceiptStatusEnum;
  page?: number;
  size?: number;
}

export interface GetBookTransactionRequest {
  year?: number;
  period?: GetBookTransactionPeriodEnum;
  tz?: string;
  platform?: string;
  status?: GetBookTransactionStatusEnum;
  page?: number;
  size?: number;
}

export interface UpdateBook1099kOperationRequest {
  updateBook1099kRequest: UpdateBook1099kRequest;
}

export interface UpdateBookExpenseOperationRequest {
  id: string;
  updateBookExpenseRequest: UpdateBookExpenseRequest;
}

export interface UpdateBookTaxProfileOperationRequest {
  updateBookTaxProfileRequest: UpdateBookTaxProfileRequest;
}

export class BooksApi extends runtime.BaseAPI {

  /**
   * Log a business expense: date, amountCents, a Schedule C category, vendor, description, receipt link, optionally recurring monthly or yearly.
   */
  async createBookExpenseRaw(requestParameters: CreateBookExpenseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBookExpenseResponse>> {
    if (requestParameters.createBookExpenseRequest === null || requestParameters.createBookExpenseRequest === undefined) {
      throw new runtime.RequiredError('createBookExpenseRequest','Required parameter requestParameters.createBookExpenseRequest was null or undefined when calling createBookExpense.');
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
      path: `/v1/books/expenses`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBookExpenseRequestToJSON(requestParameters.createBookExpenseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBookExpenseResponseFromJSON(jsonValue));
  }

  /**
   * Log a business expense: date, amountCents, a Schedule C category, vendor, description, receipt link, optionally recurring monthly or yearly.
   */
  async createBookExpense(requestParameters: CreateBookExpenseOperationRequest, initOverrides?: RequestInit): Promise<CreateBookExpenseResponse> {
    const response = await this.createBookExpenseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Import expenses from CSV text (`csv`; headers date, amount, category, vendor, note). With commit false (default) answers a preview: each row with its errors and whether it repeats an expense already in the books (same date, amount and vendor) or an earlier row; commit true imports the valid new rows as source csv.
   */
  async createBookExpenseImportRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBookExpenseImportResponse>> {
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
      path: `/v1/books/expenses/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBookExpenseImportResponseFromJSON(jsonValue));
  }

  /**
   * Import expenses from CSV text (`csv`; headers date, amount, category, vendor, note). With commit false (default) answers a preview: each row with its errors and whether it repeats an expense already in the books (same date, amount and vendor) or an earlier row; commit true imports the valid new rows as source csv.
   */
  async createBookExpenseImport(initOverrides?: RequestInit): Promise<CreateBookExpenseImportResponse> {
    const response = await this.createBookExpenseImportRaw(initOverrides);
    return await response.value();
  }

  /**
   * Book a pending receipt as one expense (source email, the attachment as its receipt). Fields given (date, amountCents, category, vendor, description) replace the pre-fill. Accepting twice answers the same expense.
   */
  async createBookReceiptInboxReceiptAcceptRaw(requestParameters: CreateBookReceiptInboxReceiptAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBookReceiptInboxReceiptAcceptResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBookReceiptInboxReceiptAccept.');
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
      path: `/v1/books/receipt-inbox/receipts/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBookReceiptInboxReceiptAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Book a pending receipt as one expense (source email, the attachment as its receipt). Fields given (date, amountCents, category, vendor, description) replace the pre-fill. Accepting twice answers the same expense.
   */
  async createBookReceiptInboxReceiptAccept(requestParameters: CreateBookReceiptInboxReceiptAcceptRequest, initOverrides?: RequestInit): Promise<CreateBookReceiptInboxReceiptAcceptResponse> {
    const response = await this.createBookReceiptInboxReceiptAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Dismiss a pending receipt: it never reaches the books.
   */
  async createBookReceiptInboxReceiptDismissRaw(requestParameters: CreateBookReceiptInboxReceiptDismissRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBookReceiptInboxReceiptDismissResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBookReceiptInboxReceiptDismiss.');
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
      path: `/v1/books/receipt-inbox/receipts/{id}/dismiss`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBookReceiptInboxReceiptDismissResponseFromJSON(jsonValue));
  }

  /**
   * Dismiss a pending receipt: it never reaches the books.
   */
  async createBookReceiptInboxReceiptDismiss(requestParameters: CreateBookReceiptInboxReceiptDismissRequest, initOverrides?: RequestInit): Promise<CreateBookReceiptInboxReceiptDismissResponse> {
    const response = await this.createBookReceiptInboxReceiptDismissRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a logged expense. It leaves the P&L and the exports.
   */
  async deleteBookExpenseRaw(requestParameters: DeleteBookExpenseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBookExpense.');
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
      path: `/v1/books/expenses/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Delete a logged expense. It leaves the P&L and the exports.
   */
  async deleteBookExpense(requestParameters: DeleteBookExpenseRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteBookExpenseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Profit and loss for a year and period on the Schedule C lines: income, COGS, gross profit, expenses (marketplace fees, postage, mileage, your categories), net profit, monthly table, per-marketplace table with 1099-K expectations, Part III COGS, estimated tax and sales tax collected by marketplaces. Money in cents.
   */
  async getBookRaw(requestParameters: GetBookRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBookResponse>> {
    const queryParameters: any = {};

    if (requestParameters.year !== undefined) {
      queryParameters['year'] = requestParameters.year;
    }

    if (requestParameters.period !== undefined) {
      queryParameters['period'] = requestParameters.period;
    }

    if (requestParameters.tz !== undefined) {
      queryParameters['tz'] = requestParameters.tz;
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
      path: `/v1/books`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBookResponseFromJSON(jsonValue));
  }

  /**
   * Profit and loss for a year and period on the Schedule C lines: income, COGS, gross profit, expenses (marketplace fees, postage, mileage, your categories), net profit, monthly table, per-marketplace table with 1099-K expectations, Part III COGS, estimated tax and sales tax collected by marketplaces. Money in cents.
   */
  async getBook(requestParameters: GetBookRequest = {}, initOverrides?: RequestInit): Promise<GetBookResponse> {
    const response = await this.getBookRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Per marketplace for a year: the 1099-K gross you recorded beside the gross Crossly computed, the difference, and whether a form is expected (federal: over $20,000 and over 200 transactions).
   */
  async getBook1099kRaw(requestParameters: GetBook1099kRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBook1099kResponse>> {
    const queryParameters: any = {};

    if (requestParameters.year !== undefined) {
      queryParameters['year'] = requestParameters.year;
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
      path: `/v1/books/1099k`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBook1099kResponseFromJSON(jsonValue));
  }

  /**
   * Per marketplace for a year: the 1099-K gross you recorded beside the gross Crossly computed, the difference, and whether a form is expected (federal: over $20,000 and over 200 transactions).
   */
  async getBook1099k(requestParameters: GetBook1099kRequest = {}, initOverrides?: RequestInit): Promise<GetBook1099kResponse> {
    const response = await this.getBook1099kRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your logged business expenses in a year and period (recurring ones expanded), with their Schedule C category. Amounts in cents.
   */
  async getBookExpenseRaw(requestParameters: GetBookExpenseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBookExpenseResponse>> {
    const queryParameters: any = {};

    if (requestParameters.year !== undefined) {
      queryParameters['year'] = requestParameters.year;
    }

    if (requestParameters.period !== undefined) {
      queryParameters['period'] = requestParameters.period;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.size !== undefined) {
      queryParameters['size'] = requestParameters.size;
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
      path: `/v1/books/expenses`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBookExpenseResponseFromJSON(jsonValue));
  }

  /**
   * Your logged business expenses in a year and period (recurring ones expanded), with their Schedule C category. Amounts in cents.
   */
  async getBookExpense(requestParameters: GetBookExpenseRequest = {}, initOverrides?: RequestInit): Promise<GetBookExpenseResponse> {
    const response = await this.getBookExpenseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sales-tax economic nexus for your direct channels (Crossly storefront, wholesale, POS, live, your own web stores): taxable sales and transactions per ship-to state over the trailing 12 months and the calendar year to date, against the state threshold (as of 2026), with progress and status (below, approaching at 80%, over). Marketplace-facilitated sales, exempt (resale certificate) sales and sales outside the US are reported beside the totals, not in them. Money in cents. Not tax advice.
   */
  async getBookNexusRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBookNexusResponse>> {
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
      path: `/v1/books/nexus`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBookNexusResponseFromJSON(jsonValue));
  }

  /**
   * Sales-tax economic nexus for your direct channels (Crossly storefront, wholesale, POS, live, your own web stores): taxable sales and transactions per ship-to state over the trailing 12 months and the calendar year to date, against the state threshold (as of 2026), with progress and status (below, approaching at 80%, over). Marketplace-facilitated sales, exempt (resale certificate) sales and sales outside the US are reported beside the totals, not in them. Money in cents. Not tax advice.
   */
  async getBookNexus(initOverrides?: RequestInit): Promise<GetBookNexusResponse> {
    const response = await this.getBookNexusRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your receipt inbox: the receipts+<token>@email.crossly.net address to email or forward receipts to, whether it is on, how many receipts wait, and when the last one arrived.
   */
  async getBookReceiptInboxRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBookReceiptInboxResponse>> {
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
      path: `/v1/books/receipt-inbox`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBookReceiptInboxResponseFromJSON(jsonValue));
  }

  /**
   * Your receipt inbox: the receipts+<token>@email.crossly.net address to email or forward receipts to, whether it is on, how many receipts wait, and when the last one arrived.
   */
  async getBookReceiptInbox(initOverrides?: RequestInit): Promise<GetBookReceiptInboxResponse> {
    const response = await this.getBookReceiptInboxRaw(initOverrides);
    return await response.value();
  }

  /**
   * Receipts emailed to your receipt inbox, newest first, with the pre-filled vendor, amount (cents), date, suggested Schedule C category and the attachment link. status pending (default), accepted or dismissed. Paged.
   */
  async getBookReceiptInboxReceiptRaw(requestParameters: GetBookReceiptInboxReceiptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBookReceiptInboxReceiptResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.size !== undefined) {
      queryParameters['size'] = requestParameters.size;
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
      path: `/v1/books/receipt-inbox/receipts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBookReceiptInboxReceiptResponseFromJSON(jsonValue));
  }

  /**
   * Receipts emailed to your receipt inbox, newest first, with the pre-filled vendor, amount (cents), date, suggested Schedule C category and the attachment link. status pending (default), accepted or dismissed. Paged.
   */
  async getBookReceiptInboxReceipt(requestParameters: GetBookReceiptInboxReceiptRequest = {}, initOverrides?: RequestInit): Promise<GetBookReceiptInboxReceiptResponse> {
    const response = await this.getBookReceiptInboxReceiptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your tax profile: time zone for books boundaries, filing status, state, set-aside and rate assumptions, accounting method, and business name, EIN and address.
   */
  async getBookTaxProfileRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBookTaxProfileResponse>> {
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
      path: `/v1/books/tax-profile`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBookTaxProfileResponseFromJSON(jsonValue));
  }

  /**
   * Your tax profile: time zone for books boundaries, filing status, state, set-aside and rate assumptions, accounting method, and business name, EIN and address.
   */
  async getBookTaxProfile(initOverrides?: RequestInit): Promise<GetBookTaxProfileResponse> {
    const response = await this.getBookTaxProfileRaw(initOverrides);
    return await response.value();
  }

  /**
   * The sale rows behind any P&L line, newest first: gross, refunded, fee and fee source, shipping, COGS, tax collected and net, in cents.
   */
  async getBookTransactionRaw(requestParameters: GetBookTransactionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBookTransactionResponse>> {
    const queryParameters: any = {};

    if (requestParameters.year !== undefined) {
      queryParameters['year'] = requestParameters.year;
    }

    if (requestParameters.period !== undefined) {
      queryParameters['period'] = requestParameters.period;
    }

    if (requestParameters.tz !== undefined) {
      queryParameters['tz'] = requestParameters.tz;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.size !== undefined) {
      queryParameters['size'] = requestParameters.size;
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
      path: `/v1/books/transactions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBookTransactionResponseFromJSON(jsonValue));
  }

  /**
   * The sale rows behind any P&L line, newest first: gross, refunded, fee and fee source, shipping, COGS, tax collected and net, in cents.
   */
  async getBookTransaction(requestParameters: GetBookTransactionRequest = {}, initOverrides?: RequestInit): Promise<GetBookTransactionResponse> {
    const response = await this.getBookTransactionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record what a marketplace reported on its 1099-K for a year (gross in cents, transactions, notes). Answers the year\'s reconciliation, as GET /v1/books/1099k does.
   */
  async updateBook1099kRaw(requestParameters: UpdateBook1099kOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBook1099kResponse>> {
    if (requestParameters.updateBook1099kRequest === null || requestParameters.updateBook1099kRequest === undefined) {
      throw new runtime.RequiredError('updateBook1099kRequest','Required parameter requestParameters.updateBook1099kRequest was null or undefined when calling updateBook1099k.');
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
      path: `/v1/books/1099k`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBook1099kRequestToJSON(requestParameters.updateBook1099kRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBook1099kResponseFromJSON(jsonValue));
  }

  /**
   * Record what a marketplace reported on its 1099-K for a year (gross in cents, transactions, notes). Answers the year\'s reconciliation, as GET /v1/books/1099k does.
   */
  async updateBook1099k(requestParameters: UpdateBook1099kOperationRequest, initOverrides?: RequestInit): Promise<GetBook1099kResponse> {
    const response = await this.updateBook1099kRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a logged expense.
   */
  async updateBookExpenseRaw(requestParameters: UpdateBookExpenseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBookExpenseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBookExpense.');
    }

    if (requestParameters.updateBookExpenseRequest === null || requestParameters.updateBookExpenseRequest === undefined) {
      throw new runtime.RequiredError('updateBookExpenseRequest','Required parameter requestParameters.updateBookExpenseRequest was null or undefined when calling updateBookExpense.');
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
      path: `/v1/books/expenses/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBookExpenseRequestToJSON(requestParameters.updateBookExpenseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBookExpenseResponseFromJSON(jsonValue));
  }

  /**
   * Change a logged expense.
   */
  async updateBookExpense(requestParameters: UpdateBookExpenseOperationRequest, initOverrides?: RequestInit): Promise<CreateBookExpenseResponse> {
    const response = await this.updateBookExpenseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update your tax profile: time zone, filing status, state, set-aside and rate assumptions (basis points), accounting method, business name, EIN and address. Fields left out are unchanged.
   */
  async updateBookTaxProfileRaw(requestParameters: UpdateBookTaxProfileOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBookTaxProfileResponse>> {
    if (requestParameters.updateBookTaxProfileRequest === null || requestParameters.updateBookTaxProfileRequest === undefined) {
      throw new runtime.RequiredError('updateBookTaxProfileRequest','Required parameter requestParameters.updateBookTaxProfileRequest was null or undefined when calling updateBookTaxProfile.');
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
      path: `/v1/books/tax-profile`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBookTaxProfileRequestToJSON(requestParameters.updateBookTaxProfileRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBookTaxProfileResponseFromJSON(jsonValue));
  }

  /**
   * Update your tax profile: time zone, filing status, state, set-aside and rate assumptions (basis points), accounting method, business name, EIN and address. Fields left out are unchanged.
   */
  async updateBookTaxProfile(requestParameters: UpdateBookTaxProfileOperationRequest, initOverrides?: RequestInit): Promise<GetBookTaxProfileResponse> {
    const response = await this.updateBookTaxProfileRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetBookPeriodEnum {
  Fy = 'fy',
  Ytd = 'ytd',
  Q1 = 'q1',
  Q2 = 'q2',
  Q3 = 'q3',
  Q4 = 'q4',
  M01 = 'm01',
  M02 = 'm02',
  M03 = 'm03',
  M04 = 'm04',
  M05 = 'm05',
  M06 = 'm06',
  M07 = 'm07',
  M08 = 'm08',
  M09 = 'm09',
  M10 = 'm10',
  M11 = 'm11',
  M12 = 'm12'
}
export enum GetBookExpensePeriodEnum {
  Fy = 'fy',
  Ytd = 'ytd',
  Q1 = 'q1',
  Q2 = 'q2',
  Q3 = 'q3',
  Q4 = 'q4',
  M01 = 'm01',
  M02 = 'm02',
  M03 = 'm03',
  M04 = 'm04',
  M05 = 'm05',
  M06 = 'm06',
  M07 = 'm07',
  M08 = 'm08',
  M09 = 'm09',
  M10 = 'm10',
  M11 = 'm11',
  M12 = 'm12'
}
export enum GetBookReceiptInboxReceiptStatusEnum {
  Pending = 'pending',
  Accepted = 'accepted',
  Dismissed = 'dismissed'
}
export enum GetBookTransactionPeriodEnum {
  Fy = 'fy',
  Ytd = 'ytd',
  Q1 = 'q1',
  Q2 = 'q2',
  Q3 = 'q3',
  Q4 = 'q4',
  M01 = 'm01',
  M02 = 'm02',
  M03 = 'm03',
  M04 = 'm04',
  M05 = 'm05',
  M06 = 'm06',
  M07 = 'm07',
  M08 = 'm08',
  M09 = 'm09',
  M10 = 'm10',
  M11 = 'm11',
  M12 = 'm12'
}
export enum GetBookTransactionStatusEnum {
  Completed = 'completed',
  Cancelled = 'cancelled',
  Refunded = 'refunded',
  Pending = 'pending',
  All = 'all'
}
