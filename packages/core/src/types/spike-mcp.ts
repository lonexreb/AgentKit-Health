export interface SpikeMcpRequest {
  method: string;
  params: {
    userId: string;
    dataType: string;
    dateRange?: { start: string; end: string };
  };
}

export interface SpikeMcpResponse<T = unknown> {
  data: T;
  metadata: {
    source: string;
    deviceType: string;
    lastSync: string;
  };
}
