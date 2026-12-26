
# from urllib.parse import quote_plus, urlsplit


# def normalize_google_map_embed_url(
#     raw_input: str | None
# ) -> str | None:
#     """
#     Convert a Google Maps URL or location query
#     into a Google Maps embeddable URL.
#     """

#     if not raw_input or not raw_input.strip():
#         return None

#     cleaned_input = raw_input.strip()

#     # Check whether the input is already a Google Maps embed URL
#     parsed_url = urlsplit(cleaned_input)

#     allowed_hosts = {
#         "google.com",
#         "www.google.com",
#         "maps.google.com"
#     }

#     if (
#         parsed_url.scheme == "https"
#         and parsed_url.hostname in allowed_hosts
#         and parsed_url.port in (None, 443)
#         and parsed_url.username is None
#         and parsed_url.password is None
#         and parsed_url.path.startswith("/maps/embed")
#     ):
#         return cleaned_input

#     # Treat other inputs as an address or place query
#     encoded_query = quote_plus(cleaned_input)

#     return (
#         "https://maps.google.com/maps"
#         f"?q={encoded_query}"
#         "&t=&z=13&ie=UTF8&iwloc=&output=embed"
#     )

from urllib.parse import (
    quote_plus,
    urlsplit,
    parse_qs,
    unquote_plus
)


ALLOWED_GOOGLE_MAP_HOSTS = {
    "google.com",
    "www.google.com",
    "maps.google.com"
}


def build_embed_url(location: str) -> str:
    """Build a Google Maps embed URL from a location."""

    encoded_query = quote_plus(location)

    return (
        "https://maps.google.com/maps"
        f"?q={encoded_query}"
        "&t=&z=13&ie=UTF8&iwloc=&output=embed"
    )


def normalize_google_map_embed_url(
    raw_input: str | None
) -> str | None:
    """
    Convert supported Google Maps URLs or plain addresses
    into embeddable Google Maps URLs.
    """

    if not raw_input or not raw_input.strip():
        return None

    cleaned_input = raw_input.strip()

    try:
        parsed_url = urlsplit(cleaned_input)

        # Handle URL inputs
        if parsed_url.scheme or parsed_url.netloc:

            # Accept only trusted Google Maps HTTPS URLs
            if (
                parsed_url.scheme != "https"
                or parsed_url.hostname not in ALLOWED_GOOGLE_MAP_HOSTS
                or parsed_url.port not in (None, 443)
                or parsed_url.username is not None
                or parsed_url.password is not None
            ):
                return None

            path = parsed_url.path.rstrip("/")
            query_params = parse_qs(parsed_url.query)

            # Preserve existing Google Maps embed URLs
            if path == "/maps/embed":
                if query_params.get("pb"):
                    return cleaned_input

                if query_params.get("q"):
                    return build_embed_url(query_params["q"][0])

                return None

            # Validate regular Google Maps paths
            is_maps_path = (
                path == "/maps"
                or path.startswith("/maps/")
                or (
                    parsed_url.hostname == "maps.google.com"
                    and not path
                )
            )

            if not is_maps_path:
                return None

            # Extract location from standard Maps URLs
            location = (
                query_params.get("q", [""])[0]
                or query_params.get("query", [""])[0]
            ).strip()

            if location:
                return build_embed_url(location)

            # Handle Google Maps place and search URLs
            for prefix in ("/maps/place/", "/maps/search/"):
                if path.startswith(prefix):

                    place = path[len(prefix):].split("/")[0]
                    place = unquote_plus(place).strip()

                    if place:
                        return build_embed_url(place)

            return None

    except ValueError:
        return None

    # Handle plain addresses
    return build_embed_url(cleaned_input)