export default async function verifyRequestData(body) {
  try {
    const verifiedData = await window.backend.verifyRequestData(body);
    if (!verifiedData.success) {
      return {
        isSuccessful: verifiedData.success,
        message: "An unexpected error occurred while verifying request data",
        result: verifiedData,
      };
    } else {
      return {
        isSuccessful: verifiedData.success,
        message: "Success while verifying request data",
        result: verifiedData,
      };
    }
  } catch (err) {
    throw new Error(err);
  }
}
