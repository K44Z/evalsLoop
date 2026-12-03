export default class {
  id() { return 'support-agent'; }
  async callApi(msg) {
    const tool = /where is|track/i.test(msg) ? 'track_order'
      : /return|refund/i.test(msg) ? 'refund_tool'
        : 'no_tool';
    return { output: tool };
  }
};
