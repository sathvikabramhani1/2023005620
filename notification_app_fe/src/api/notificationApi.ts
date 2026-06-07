import axios from "axios";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzc3dheWFtcEBnaXRhbS5pbiIsImV4cCI6MTc4MDgxNzA1NCwiaWF0IjoxNzgwODE2MTU0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZDUyNTkwMjMtOWM2OC00ZWY0LWI2YzEtYjM1YjQyZmEzZDAyIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic3dheWFtcGFrYW0gc2F0aHZpa2EgYnJhbWhhbmkiLCJzdWIiOiJiMjAzNGQxMS0yODBmLTRiNjItODY1Yi02ZWQ0Yzg2MjcwNWMifSwiZW1haWwiOiJzc3dheWFtcEBnaXRhbS5pbiIsIm5hbWUiOiJzd2F5YW1wYWthbSBzYXRodmlrYSBicmFtaGFuaSIsInJvbGxObyI6IjIwMjMwMDU2MjAiLCJhY2Nlc3NDb2RlIjoid2dLdGdaIiwiY2xpZW50SUQiOiJiMjAzNGQxMS0yODBmLTRiNjItODY1Yi02ZWQ0Yzg2MjcwNWMiLCJjbGllbnRTZWNyZXQiOiJZR2ZqRWtlUHhTalFlY2phIn0.-0t0AtctvRl6NX7gcEXeJSlAabsPWsFdaNJG3tVRYXM";

export const getNotifications = async () => {
  const response = await axios.get(
    "http://4.224.186.213/evaluation-service/notifications",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log(response.data);

  return response.data.notifications;
};