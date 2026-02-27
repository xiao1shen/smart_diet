import httpx
import os
from dotenv import load_dotenv

load_dotenv()


class FatSecretAPI:
    def __init__(self):
        self.client_id = os.getenv("FATSECRET_CLIENT_ID")
        self.client_secret = os.getenv("FATSECRET_CLIENT_SECRET")
        self.token_url = "https://oauth.fatsecret.com/connect/token"
        self.base_url = "https://platform.fatsecret.com/rest/server.api"
        self.access_token = None

    async def _get_token(self):
        """获取 OAuth2 Access Token"""
        async with httpx.AsyncClient() as client:
            response = await client.post(
                self.token_url,
                auth=(self.client_id, self.client_secret),
                data={"grant_type": "client_credentials", "scope": "basic"}
            )
            data = response.json()
            self.access_token = data["access_token"]

    async def search_food(self, query: str):
        """搜索食物并解析营养数据"""
        if not self.access_token:
            await self._get_token()

        params = {
            "method": "foods.search",
            "search_expression": query,
            "format": "json",
            "max_results": 5
        }
        headers = {"Authorization": f"Bearer {self.access_token}"}

        async with httpx.AsyncClient() as client:
            res = await client.get(self.base_url, params=params, headers=headers)
            print(f"FatSecret 返回状态: {res.status_code}")  # 👈 增加这行
            print(f"FatSecret 返回数据: {res.text}")  # 👈 增加这行
            results = res.json()

            food_list = []
            foods = results.get("foods", {}).get("food", [])

            # 如果只返回了一个结果，API 会返回字典而不是列表
            if isinstance(foods, dict):
                foods = [foods]

            for f in foods:
                # FatSecret 的描述字符串通常包含营养信息，如 "Per 100g - Calories: 150kcal | Fat: 5g..."
                # 这里需要简单的字符串解析或调用 foods.get 获取详情
                food_list.append({
                    "name": f["food_name"],
                    "unit": "100g",
                    "external_id": f["food_id"],
                    "description": f.get("food_description", "")
                })
            return food_list