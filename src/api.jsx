const API_URL = "http://localhost:3000";

function getToken() {
  const token = window.localStorage.getItem("token");
  if (!token) {
    console.error("Token não encontrado no Local Storage.");
  }
  return token;
}

// FUNÇÕES DE AUTENTICAÇÃO E TOKEN

export function TOKEN_POST(body) {
  return {
    url: API_URL + "/token",
    options: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  };
}

export function TOKEN_VALIDATE_POST(token) {
  return {
    url: API_URL + "/token/validate",
    options: {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
      },
    },
  };
}

export function USER_POST(body) {
  return {
    url: API_URL + "/user",
    options: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  };
}

export function USER_GET() {
  const token = getToken();
  if (!token) return { url: "", options: {} };

  return {
    url: API_URL + "/user",
    options: {
      method: "GET",
      headers: {
        Authorization: "Bearer " + token,
      },
    },
  };
}

export function USER_PROFILE_GET(username) {
  return {
    url: `${API_URL}/users/${username}`,
    options: {
      method: "GET",
      cache: "no-store",
    },
  };
}

export function USER_SEARCH(username) {
  return {
    url: `${API_URL}/users/search?username=${username}`,
    options: {
      method: "GET",
      cache: "no-store",
    },
  };
}

// FUNÇÕES DE FOTO

export function PHOTO_POST(formData) {
  const token = getToken();
  if (!token) return { url: "", options: {} };

  return {
    url: `${API_URL}/photos`,
    options: {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
      },
      body: formData,
    },
  };
}

export function PHOTOS_GET(params) {
  const query = new URLSearchParams();
  if (params.user_id) query.append("user_id", params.user_id);
  if (params._total) query.append("_total", params._total);
  if (params._page) query.append("_page", params._page);

  return {
    url: `${API_URL}/photos?${query.toString()}`,
    options: {
      method: "GET",
      cache: "no-store",
    },
  };
}

export function PHOTO_GET_SINGLE(id) {
  return {
    url: `${API_URL}/photos/${id}`,
    options: {
      method: "GET",
      cache: "no-store",
    },
  };
}

export function PHOTO_DELETE(id) {
  const token = getToken();
  if (!token) return { url: "", options: {} };

  return {
    url: `${API_URL}/photos/${id}`,
    options: {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + token,
      },
    },
  };
}

//FUNÇÕES DE COMENTÁRIOS

export function COMMENT_POST(body) {
  const token = getToken();
  if (!token) return { url: "", options: {} };
  return {
    url: `${API_URL}/comments`,
    options: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify(body),
    },
  };
}
