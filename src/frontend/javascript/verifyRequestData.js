export default async function verifyRequestData(body) {
  try {
    const verifiedData = await window.backend.verifyRequestData(body);
    if (!verifiedData.success) {
      return {
        isSuccessful: verifiedData.success,
        message:
          "An unexpected error occurred while verifying request data " +
          verifiedData.error,
        data: verifiedData.data,
      };
    }
    return { ...verifiedData, isSuccessful: verifiedData.success };
  } catch (err) {
    return {
      isSuccessful: false,
      message: "An error occurred when verifying the data: " + err,
    };
  }
}
