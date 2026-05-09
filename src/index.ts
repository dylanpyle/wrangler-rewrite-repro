export default {
  fetch(request: Request): Response {
    const url = new URL(request.url);
    return Response.json(
      {
        request_url: request.url,
        echo_query_param: url.searchParams.get("echo"),
      },
      { headers: { "Content-Type": "application/json" } },
    );
  },
};
