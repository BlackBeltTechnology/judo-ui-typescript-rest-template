package hu.blackbelt.judo.ui.generator.typescript.rest.axios;

import hu.blackbelt.judo.meta.ui.data.DataFactory;
import hu.blackbelt.judo.meta.ui.data.OperationType;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The HTTP method has to match the JAX-RS generator. See change: JNG-6476. */
class UiAxiosHelperTest {

    @Test
    void onlyStatelessOperationWithoutInputIsGet() {
        assertTrue(UiAxiosHelper.isGetOperation(operation(false, false)));
        assertFalse(UiAxiosHelper.isGetOperation(operation(false, true)));
        assertFalse(UiAxiosHelper.isGetOperation(operation(true, false)));
        assertFalse(UiAxiosHelper.isGetOperation(operation(true, true)));
    }

    private static OperationType operation(boolean stateful, boolean input) {
        OperationType operation = DataFactory.eINSTANCE.createOperationType();
        operation.setIsStateful(stateful);
        if (input) {
            operation.setInput(DataFactory.eINSTANCE.createOperationParameterType());
        }
        return operation;
    }
}
