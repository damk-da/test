import javax.jws.WebMethod;
import javax.jws.WebParam;
import javax.jws.WebService;
import javax.xml.ws.Endpoint;

/** Dịch vụ SOAP đổi nhiệt độ. Lớp không có package nên phải khai báo targetNamespace. */
@WebService(targetNamespace = "http://service.ontap/")
public class NhietDo {
    // Độ không tuyệt đối: -273.15 độ C = -459.67 độ F
    private static final double MIN_C = -273.15;
    private static final double MIN_F = -459.67;

    @WebMethod
    public double CsangF(@WebParam(name = "c") double c) {
        if (c < MIN_C)
            throw new IllegalArgumentException("Nhiet do phai >= " + MIN_C + " do C");
        return c * 9 / 5 + 32;
    }

    @WebMethod
    public double FsangC(@WebParam(name = "f") double f) {
        if (f < MIN_F)
            throw new IllegalArgumentException("Nhiet do phai >= " + MIN_F + " do F");
        return (f - 32) * 5 / 9;
    }

    public static void main(String[] args) {
        Endpoint.publish("http://localhost:8080/nhietdo", new NhietDo());
        System.out.println("WSDL: http://localhost:8080/nhietdo?wsdl");
    }
}
