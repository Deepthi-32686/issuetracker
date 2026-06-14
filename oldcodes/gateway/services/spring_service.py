import requests

SPRING_BOOT_URL = "http://localhost:8080"


def get_data(endpoint):
    response = requests.get(
        f"{SPRING_BOOT_URL}{endpoint}"
    )
    return response.json()


def post_data(endpoint, data):
    response = requests.post(
        f"{SPRING_BOOT_URL}{endpoint}",
        json=data
    )
    return response.json()


def put_data(endpoint, data):
    response = requests.put(
        f"{SPRING_BOOT_URL}{endpoint}",
        json=data
    )
    return response.json()


def delete_data(endpoint):
    response = requests.delete(
        f"{SPRING_BOOT_URL}{endpoint}"
    )
    return response.text