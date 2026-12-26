
from urllib.parse import quote_plus, urlsplit


def normalize_google_map_embed_url(
    raw_input: str | None
) -> str | None:
    """
    Convert a Google Maps URL or location query
    into a Google Maps embeddable URL.
    """

    if not raw_input or not raw_input.strip():
        return None

    cleaned_input = raw_input.strip()

    # Check whether the input is already a Google Maps embed URL
    parsed_url = urlsplit(cleaned_input)

    allowed_hosts = {
        "google.com",
        "www.google.com",
        "maps.google.com"
    }

    if (
        parsed_url.scheme == "https"
        and parsed_url.hostname in allowed_hosts
        and parsed_url.port in (None, 443)
        and parsed_url.username is None
        and parsed_url.password is None
        and parsed_url.path.startswith("/maps/embed")
    ):
        return cleaned_input

    # Treat other inputs as an address or place query
    encoded_query = quote_plus(cleaned_input)

    return (
        "https://maps.google.com/maps"
        f"?q={encoded_query}"
        "&t=&z=13&ie=UTF8&iwloc=&output=embed"
    )
